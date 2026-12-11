"""Costanti di Intesa."""
DOMAIN = "intesa"
import json as _json
from pathlib import Path as _Path

try:
    VERSION = _json.loads((_Path(__file__).parent / "manifest.json").read_text())["version"]
except Exception:  # pragma: no cover
    VERSION = "0"
STORAGE_KEY = "intesa.data"
STORAGE_VERSION = 1
URL_BASE = "/intesa_static"
SIGNAL = "intesa_updated"
LEVELS = ("V", "G", "A", "R", "J")
DEFAULT_SETTINGS = {
    "lui": "Lui",
    "lei": "Lei",
    "title": "Intesa",
    "jolly_chance": 15,
    "read_seconds": 8,
    "user_lui": "",
    "user_lei": "",
    "notify_lui": "",
    "notify_lei": "",
    "secret_to_other": False,
    "notify_url": "/love",
    "autolock_hours": 4,
}
INVITE_TTL = 12 * 3600
EVENT_INVITE = "intesa_invite"
