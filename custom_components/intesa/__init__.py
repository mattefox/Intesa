"""Intesa: gioco di carte per coppie come scheda Lovelace."""
from __future__ import annotations

import hashlib
import json
import logging
import re
import secrets
import time
from pathlib import Path
from typing import Any

import voluptuous as vol

from homeassistant.components import frontend, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import (
    async_dispatcher_connect,
    async_dispatcher_send,
)
from homeassistant.helpers.storage import Store

from .const import (
    DEFAULT_SETTINGS,
    EVENT_INVITE,
    INVITE_TTL,
    DOMAIN,
    LEVELS,
    SIGNAL,
    STORAGE_KEY,
    STORAGE_VERSION,
    URL_BASE,
    VERSION,
)

_LOGGER = logging.getLogger(__name__)
HERE = Path(__file__).parent


def _clean_card(raw: Any) -> dict | None:
    """Normalizza una carta ricevuta dal frontend."""
    if not isinstance(raw, dict):
        return None
    level = raw.get("level")
    text = str(raw.get("text", "")).strip()[:600]
    cid = str(raw.get("id", "")).strip()[:60]
    if level not in LEVELS or not text or not cid:
        return None
    return {
        "id": cid,
        "level": level,
        "title": str(raw.get("title", "")).strip()[:60],
        "text": text,
        "enabled": bool(raw.get("enabled", True)),
        "source": str(raw.get("source", "Mia")).strip()[:20] or "Mia",
    }


def _secret_meta(data: dict) -> list[dict]:
    """Elenco delle carte segrete senza il testo."""
    return [
        {"id": c["id"], "author": c["author"], "level": c["level"]}
        for c in data.get("secret", [])
    ]


def _clean_stat(raw: Any) -> dict | None:
    """Normalizza una partita salvata nelle statistiche."""
    if not isinstance(raw, dict):
        return None
    counts_raw = raw.get("counts")
    if not isinstance(counts_raw, dict):
        return None
    counts = {}
    for level in ("V", "G", "A", "R"):
        try:
            counts[level] = max(0, min(9999, int(counts_raw.get(level, 0) or 0)))
        except (TypeError, ValueError):
            counts[level] = 0
    out = {
        "id": str(raw.get("id", "")).strip()[:60],
        "ended_at": str(raw.get("ended_at", ""))[:40],
        "counts": counts,
    }
    if not out["id"]:
        return None
    started = raw.get("started_at")
    if isinstance(started, str):
        out["started_at"] = started[:40]
    return out


def _clean_settings(raw: Any, current: dict) -> dict:
    out = dict(current)
    if not isinstance(raw, dict):
        return out
    for key in ("lui", "lei"):
        if key in raw:
            out[key] = str(raw[key]).strip()[:20] or DEFAULT_SETTINGS[key]
    for key in ("user_lui", "user_lei"):
        if key in raw:
            out[key] = str(raw[key]).strip()[:64]
    if "autolock_hours" in raw:
        try:
            out["autolock_hours"] = max(0, min(72, int(raw["autolock_hours"])))
        except (TypeError, ValueError):
            pass
    if "notify_url" in raw:
        u = str(raw["notify_url"]).strip()[:200]
        out["notify_url"] = u or DEFAULT_SETTINGS["notify_url"]
    if "secret_to_other" in raw:
        out["secret_to_other"] = bool(raw["secret_to_other"])
    for key in ("notify_lui", "notify_lei"):
        if key in raw:
            v = str(raw[key]).strip()[:80]
            out[key] = v.split(".", 1)[1] if v.startswith("notify.") else v
    if out.get("user_lui") and out.get("user_lui") == out.get("user_lei"):
        out["user_lei"] = ""
    if "title" in raw:
        out["title"] = str(raw["title"]).strip()[:40] or DEFAULT_SETTINGS["title"]
    if "jolly_chance" in raw:
        try:
            out["jolly_chance"] = max(0, min(100, int(raw["jolly_chance"])))
        except (TypeError, ValueError):
            pass
    if "read_seconds" in raw:
        try:
            out["read_seconds"] = max(0, min(60, int(raw["read_seconds"])))
        except (TypeError, ValueError):
            pass
    return out


PIN_RE = re.compile(r"^\d{4}$")
MAX_FAILS = 5
LOCK_SECONDS = 60


def _hash_pin(pin: str, salt: str) -> str:
    return hashlib.pbkdf2_hmac("sha256", pin.encode(), bytes.fromhex(salt), 100_000).hex()


class IntesaStore:
    """Mazzo, impostazioni e stato partita, salvati in .storage."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._store = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.data: dict = {}
        self.fails = 0
        self.locked_until = 0.0

    @property
    def pin_info(self) -> dict:
        pin = self.data.get("pin")
        return {"set": bool(pin), "v": pin["v"] if pin else 0}

    def lock_view(self) -> dict:
        """Stato del blocco condiviso: bloccato se il PIN c'è e nessuno ha sbloccato di recente."""
        if not self.data.get("pin"):
            return {"locked": False, "remaining": None}
        since = (self.data.get("lock") or {}).get("unlocked_at", 0)
        if not since:
            return {"locked": True, "remaining": None}
        hours = int(self.data["settings"].get("autolock_hours", 0) or 0)
        if hours <= 0:
            return {"locked": False, "remaining": None}
        left = since + hours * 3600 - time.time()
        if left <= 0:
            return {"locked": True, "remaining": None}
        return {"locked": False, "remaining": int(left)}

    def set_unlocked(self) -> None:
        self.data["lock"] = {"unlocked_at": time.time()}
        self.save()

    def set_locked(self) -> None:
        self.data["lock"] = {"unlocked_at": 0}
        self.save()

    def retry_in(self) -> int:
        return max(0, int(self.locked_until - time.monotonic() + 0.999))

    async def async_check_pin(self, pin: Any) -> bool:
        """Verifica il PIN con limite di tentativi."""
        stored = self.data.get("pin")
        if not stored:
            return True
        if self.retry_in() > 0:
            return False
        ok = False
        if isinstance(pin, str) and PIN_RE.match(pin):
            digest = await self.hass.async_add_executor_job(_hash_pin, pin, stored["salt"])
            ok = secrets.compare_digest(digest, stored["hash"])
        if ok:
            self.fails = 0
        else:
            self.fails += 1
            if self.fails >= MAX_FAILS:
                self.fails = 0
                self.locked_until = time.monotonic() + LOCK_SECONDS
        return ok

    async def async_load(self) -> None:
        data = await self._store.async_load()
        if not data:
            data = {}
        if "deck" not in data:
            data["deck"] = await self.async_defaults()
        data.setdefault("settings", dict(DEFAULT_SETTINGS))
        data["settings"] = {**DEFAULT_SETTINGS, **data["settings"]}
        data.setdefault("state", {})
        data.setdefault("stats", [])
        data.setdefault("secret", [])
        data.setdefault("invite", None)
        self.data = data
        self.save()

    async def async_defaults(self) -> list[dict]:
        def _read() -> list[dict]:
            with open(HERE / "default_cards.json", encoding="utf-8") as fh:
                return json.load(fh)

        return await self.hass.async_add_executor_job(_read)

    @callback
    def save(self) -> None:
        self._store.async_delay_save(lambda: self.data, 1)


def _me(hass, connection) -> str | None:
    """Chi è l'utente collegato: 'lui', 'lei' oppure None se non abbinato."""
    user = getattr(connection, "user", None)
    uid = getattr(user, "id", None)
    if not uid:
        return None
    st = _store(hass).data["settings"]
    if uid == st.get("user_lui") and uid != st.get("user_lei"):
        return "lui"
    if uid == st.get("user_lei") and uid != st.get("user_lui"):
        return "lei"
    return None


def _invite_view(data: dict) -> dict | None:
    inv = data.get("invite")
    if not inv:
        return None
    if time.time() - inv.get("ts", 0) > INVITE_TTL:
        return None
    return inv


def _store(hass: HomeAssistant) -> IntesaStore:
    return hass.data[DOMAIN]["store"]


@websocket_api.websocket_command({vol.Required("type"): "intesa/get"})
@callback
def ws_get(hass, connection, msg):
    data = _store(hass).data
    connection.send_result(
        msg["id"],
        {
            "deck": data["deck"],
            "settings": data["settings"],
            "state": data["state"],
            "pin": _store(hass).pin_info,
            "stats": data.get("stats", []),
            "secret": _secret_meta(data),
            "invite": _invite_view(data),
            "lock": _store(hass).lock_view(),
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "intesa/save_deck",
        vol.Required("deck"): list,
        vol.Optional("client"): str,
    }
)
@callback
def ws_save_deck(hass, connection, msg):
    cards = []
    seen = set()
    for raw in msg["deck"][:2000]:
        card = _clean_card(raw)
        if card and card["id"] not in seen:
            seen.add(card["id"])
            cards.append(card)
    store = _store(hass)
    store.data["deck"] = cards
    store.save()
    async_dispatcher_send(hass, SIGNAL, "deck", cards, msg.get("client"))
    connection.send_result(msg["id"], {"count": len(cards)})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "intesa/save_settings",
        vol.Required("settings"): dict,
        vol.Optional("client"): str,
    }
)
@callback
def ws_save_settings(hass, connection, msg):
    store = _store(hass)
    store.data["settings"] = _clean_settings(msg["settings"], store.data["settings"])
    store.save()
    async_dispatcher_send(
        hass, SIGNAL, "settings", store.data["settings"], msg.get("client")
    )
    async_dispatcher_send(hass, SIGNAL, "lock", store.lock_view(), None)
    connection.send_result(msg["id"], store.data["settings"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): "intesa/save_stats",
        vol.Required("stats"): list,
        vol.Optional("client"): str,
    }
)
@callback
def ws_save_stats(hass, connection, msg):
    stats = []
    seen = set()
    for raw in msg["stats"][:500]:
        item = _clean_stat(raw)
        if item and item["id"] not in seen:
            seen.add(item["id"])
            stats.append(item)
    store = _store(hass)
    store.data["stats"] = stats
    store.save()
    async_dispatcher_send(hass, SIGNAL, "stats", stats, msg.get("client"))
    connection.send_result(msg["id"], {"count": len(stats)})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "intesa/add_secret",
        vol.Optional("author"): vol.In(("lui", "lei")),
        vol.Required("level"): vol.In(("V", "G", "A", "R")),
        vol.Optional("title"): str,
        vol.Required("text"): str,
        vol.Optional("client"): str,
    }
)
@callback
def ws_add_secret(hass, connection, msg):
    """Aggiunge una carta segreta: il testo resta solo sul server."""
    store = _store(hass)
    author = _me(hass, connection) or msg.get("author")
    if author not in ("lui", "lei"):
        connection.send_error(msg["id"], "no_author", "Autore non riconosciuto")
        return
    text = msg["text"].strip()[:600]
    if not text:
        connection.send_error(msg["id"], "empty", "Il testo è vuoto")
        return
    if len(store.data["secret"]) >= 200:
        connection.send_error(msg["id"], "too_many", "Troppe carte segrete")
        return
    card = {
        "id": "s" + secrets.token_hex(6),
        "author": author,
        "level": msg["level"],
        "title": msg.get("title", "").strip()[:60],
        "text": text,
    }
    store.data["secret"].append(card)
    store.save()
    meta = _secret_meta(store.data)
    async_dispatcher_send(hass, SIGNAL, "secret", meta, msg.get("client"))
    connection.send_result(msg["id"], {"secret": meta})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "intesa/delete_secret",
        vol.Required("secret_id"): str,
        vol.Optional("as"): vol.In(("lui", "lei")),
        vol.Optional("client"): str,
    }
)
@callback
def ws_delete_secret(hass, connection, msg):
    """Elimina una carta segreta: solo chi l'ha scritta."""
    store = _store(hass)
    found = next((c for c in store.data["secret"] if c["id"] == msg["secret_id"]), None)
    if not found:
        connection.send_error(msg["id"], "not_found", "Carta segreta non trovata")
        return
    if (_me(hass, connection) or msg.get("as")) != found["author"]:
        connection.send_error(msg["id"], "not_author", "Solo chi l'ha scritta può eliminarla")
        return
    store.data["secret"] = [c for c in store.data["secret"] if c["id"] != found["id"]]
    store.save()
    meta = _secret_meta(store.data)
    async_dispatcher_send(hass, SIGNAL, "secret", meta, msg.get("client"))
    connection.send_result(msg["id"], {"secret": meta})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "intesa/read_secret",
        vol.Required("secret_id"): str,
        vol.Optional("as"): vol.In(("lui", "lei")),
    }
)
@callback
def ws_read_secret(hass, connection, msg):
    """Mostra il testo di una carta segreta a chi l'ha scritta (e solo a lui)."""
    store = _store(hass)
    found = next((c for c in store.data["secret"] if c["id"] == msg["secret_id"]), None)
    if not found:
        connection.send_error(msg["id"], "not_found", "Carta segreta non trovata")
        return
    if (_me(hass, connection) or msg.get("as")) != found["author"]:
        connection.send_error(msg["id"], "not_author", "Solo chi l'ha scritta può leggerla")
        return
    connection.send_result(msg["id"], {"text": found["text"], "title": found.get("title", "")})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "intesa/reveal_secret",
        vol.Required("secret_id"): str,
        vol.Optional("client"): str,
    }
)
@callback
def ws_reveal_secret(hass, connection, msg):
    """Svela una carta segreta e la sposta nel mazzo normale."""
    store = _store(hass)
    found = next((c for c in store.data["secret"] if c["id"] == msg["secret_id"]), None)
    if not found:
        connection.send_error(msg["id"], "not_found", "Carta segreta non trovata")
        return
    card = {
        "id": found["id"],
        "level": found["level"],
        "title": found.get("title", ""),
        "text": found["text"],
        "enabled": True,
        "source": "Segreta",
        "secret_by": found["author"],
    }
    store.data["secret"] = [c for c in store.data["secret"] if c["id"] != found["id"]]
    store.data["deck"].append(
        {k: v for k, v in card.items() if k != "secret_by"}
    )
    store.save()
    client = msg.get("client")
    async_dispatcher_send(hass, SIGNAL, "deck", store.data["deck"], client)
    async_dispatcher_send(hass, SIGNAL, "secret", _secret_meta(store.data), client)
    connection.send_result(msg["id"], {"card": {k: v for k, v in card.items() if k != "secret_by"}, "author": found["author"]})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "intesa/save_state",
        vol.Required("state"): dict,
        vol.Optional("client"): str,
    }
)
@callback
def ws_save_state(hass, connection, msg):
    store = _store(hass)
    store.data["state"] = msg["state"]
    store.save()
    async_dispatcher_send(hass, SIGNAL, "state", msg["state"], msg.get("client"))
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): "intesa/restore_defaults",
        vol.Optional("full", default=False): bool,
        vol.Optional("client"): str,
    }
)
@websocket_api.async_response
async def ws_restore_defaults(hass, connection, msg):
    """Riaggiunge le carte predefinite mancanti, o ripristina tutto (full)."""
    store = _store(hass)
    defaults = await store.async_defaults()
    if msg["full"]:
        deck = defaults
    else:
        have = {c["id"] for c in store.data["deck"]}
        deck = store.data["deck"] + [c for c in defaults if c["id"] not in have]
    store.data["deck"] = deck
    store.save()
    async_dispatcher_send(hass, SIGNAL, "deck", deck, msg.get("client"))
    connection.send_result(msg["id"], {"deck": deck})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "intesa/verify_pin",
        vol.Required("pin"): str,
        vol.Optional("client"): str,
    }
)
@websocket_api.async_response
async def ws_verify_pin(hass, connection, msg):
    store = _store(hass)
    ok = await store.async_check_pin(msg["pin"])
    if ok:
        store.set_unlocked()
        async_dispatcher_send(hass, SIGNAL, "lock", store.lock_view(), msg.get("client"))
    connection.send_result(
        msg["id"],
        {"ok": ok, "v": store.pin_info["v"], "retry_in": store.retry_in(), "lock": store.lock_view()},
    )


@websocket_api.websocket_command(
    {vol.Required("type"): "intesa/lock", vol.Optional("client"): str}
)
@callback
def ws_lock(hass, connection, msg):
    """Blocca la scheda su tutti i dispositivi."""
    store = _store(hass)
    store.set_locked()
    view = store.lock_view()
    async_dispatcher_send(hass, SIGNAL, "lock", view, msg.get("client"))
    connection.send_result(msg["id"], {"lock": view})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "intesa/set_pin",
        vol.Optional("old_pin"): str,
        vol.Optional("new_pin"): vol.Any(str, None),
        vol.Optional("client"): str,
    }
)
@websocket_api.async_response
async def ws_set_pin(hass, connection, msg):
    """Imposta, cambia o rimuove il PIN. Se esiste già serve il PIN attuale."""
    store = _store(hass)
    if store.data.get("pin") and not await store.async_check_pin(msg.get("old_pin")):
        connection.send_result(
            msg["id"], {"ok": False, "retry_in": store.retry_in(), **store.pin_info}
        )
        return
    new = msg.get("new_pin")
    if new is not None and not PIN_RE.match(new):
        connection.send_error(msg["id"], "invalid_pin", "Il PIN deve avere 4 cifre")
        return
    old_v = store.pin_info["v"]
    if new is None:
        store.data["pin"] = None
    else:
        salt = secrets.token_hex(16)
        digest = await hass.async_add_executor_job(_hash_pin, new, salt)
        store.data["pin"] = {"salt": salt, "hash": digest, "v": old_v + 1}
    store.set_unlocked()
    info = store.pin_info
    async_dispatcher_send(hass, SIGNAL, "pin", info, msg.get("client"))
    async_dispatcher_send(hass, SIGNAL, "lock", store.lock_view(), msg.get("client"))
    connection.send_result(msg["id"], {"ok": True, **info, "lock": store.lock_view()})


@websocket_api.websocket_command({vol.Required("type"): "intesa/list_users"})
@websocket_api.async_response
async def ws_list_users(hass, connection, msg):
    """Elenco utenti di Home Assistant (solo per gli amministratori)."""
    if not getattr(connection.user, "is_admin", False):
        connection.send_result(msg["id"], {"users": [], "admin": False})
        return
    users = await hass.auth.async_get_users()
    out = [
        {"id": u.id, "name": u.name or u.id}
        for u in users
        if u.is_active and not u.system_generated
    ]
    out.sort(key=lambda x: x["name"].lower())
    notify = sorted(hass.services.async_services().get("notify", {}).keys())
    connection.send_result(msg["id"], {"users": out, "admin": True, "notify": notify})


def _push(hass, who: str, message: str, title: str | None = None, icons: str = "\u2764\ufe0f") -> None:
    """Notifica al servizio notify abbinato a lui/lei (se configurato)."""
    st = _store(hass).data["settings"]
    name = st.get(f"notify_{who}")
    url = st.get("notify_url") or "/love"
    if not name or not hass.services.has_service("notify", name):
        return
    hass.async_create_task(
        hass.services.async_call(
            "notify",
            name,
            {
                "title": title or st.get("title", "Intesa"),
                "message": f"{icons} {message} {icons}",
                "data": {"url": url, "clickAction": url},
            },
            blocking=False,
        )
    )


def _fire_invite(hass, inv: dict) -> None:
    other = "lei" if inv["from"] == "lui" else "lui"
    st = _store(hass).data["settings"]
    if inv["status"] == "pending":
        _push(
            hass,
            other,
            f"{st.get(inv['from'])} ti invita a giocare. Apri {st.get('title', 'Intesa')} per rispondere",
            title="Giochiamo insieme?",
            icons="\U0001f495",
        )
    elif inv["status"] == "accepted":
        _push(hass, inv["from"], f"{st.get(other)} ha accettato: vi aspetta una partita.", icons="\u2764\ufe0f\u2764\ufe0f\u200d\U0001f525")
    elif inv["status"] == "declined":
        _push(hass, inv["from"], f"{st.get(other)} per ora non può. Sarà per la prossima.", icons="\u2764\ufe0f\u200d\U0001fa79\U0001f494")
    hass.bus.async_fire(
        EVENT_INVITE,
        {
            "status": inv["status"],
            "from": inv["from"],
            "to": other,
            "from_name": st.get(inv["from"]),
            "to_name": st.get(other),
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "intesa/invite",
        vol.Optional("from"): vol.In(("lui", "lei")),
        vol.Optional("client"): str,
    }
)
@callback
def ws_invite(hass, connection, msg):
    """Invia all'altra persona la richiesta di giocare."""
    store = _store(hass)
    sender = _me(hass, connection) or msg.get("from")
    if sender not in ("lui", "lei"):
        connection.send_error(msg["id"], "no_author", "Mittente non riconosciuto")
        return
    inv = {"from": sender, "status": "pending", "ts": time.time()}
    store.data["invite"] = inv
    store.save()
    async_dispatcher_send(hass, SIGNAL, "invite", inv, msg.get("client"))
    _fire_invite(hass, inv)
    connection.send_result(msg["id"], {"invite": inv})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "intesa/invite_reply",
        vol.Required("accept"): bool,
        vol.Optional("as"): vol.In(("lui", "lei")),
        vol.Optional("client"): str,
    }
)
@callback
def ws_invite_reply(hass, connection, msg):
    """L'altra persona risponde: accetto / non accetto."""
    store = _store(hass)
    inv = _invite_view(store.data)
    who = _me(hass, connection) or msg.get("as")
    if not inv or inv["status"] != "pending" or who in (None, inv["from"]):
        connection.send_error(msg["id"], "no_invite", "Nessun invito a cui rispondere")
        return
    inv = {**inv, "status": "accepted" if msg["accept"] else "declined", "reply_ts": time.time()}
    store.data["invite"] = inv
    store.save()
    async_dispatcher_send(hass, SIGNAL, "invite", inv, msg.get("client"))
    _fire_invite(hass, inv)
    connection.send_result(msg["id"], {"invite": inv})


@websocket_api.websocket_command(
    {vol.Required("type"): "intesa/invite_clear", vol.Optional("client"): str}
)
@callback
def ws_invite_clear(hass, connection, msg):
    """Chiude l'invito (annulla o presa visione della risposta)."""
    store = _store(hass)
    store.data["invite"] = None
    store.save()
    async_dispatcher_send(hass, SIGNAL, "invite", None, msg.get("client"))
    connection.send_result(msg["id"], {"invite": None})


@websocket_api.websocket_command({vol.Required("type"): "intesa/subscribe"})
@callback
def ws_subscribe(hass, connection, msg):
    @callback
    def forward(kind, payload, client):
        connection.send_message(
            websocket_api.event_message(
                msg["id"], {"kind": kind, "payload": payload, "client": client}
            )
        )

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(
        hass, SIGNAL, forward
    )
    connection.send_result(msg["id"])


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    hass.data.setdefault(DOMAIN, {})
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    domain_data = hass.data.setdefault(DOMAIN, {})
    store = IntesaStore(hass)
    await store.async_load()
    domain_data["store"] = store

    if not domain_data.get("registered"):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(URL_BASE, str(HERE / "frontend"), cache_headers=False)]
        )
        frontend.add_extra_js_url(hass, f"{URL_BASE}/intesa-card.js?v={VERSION}")
        for command in (
            ws_get,
            ws_save_deck,
            ws_save_settings,
            ws_save_state,
            ws_save_stats,
            ws_add_secret,
            ws_delete_secret,
            ws_reveal_secret,
            ws_lock,
            ws_read_secret,
            ws_list_users,
            ws_invite,
            ws_invite_reply,
            ws_invite_clear,
            ws_restore_defaults,
            ws_verify_pin,
            ws_set_pin,
            ws_subscribe,
        ):
            websocket_api.async_register_command(hass, command)
        domain_data["registered"] = True
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    return True
