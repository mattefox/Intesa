# Intesa per Home Assistant

Gioco di carte per coppie come scheda della dashboard. Mazzo doppio (prima versione + Intesa Complici), 4 livelli (Sguardi, Tocchi, Scintille, Fiamme), Jolly, timer con bip ed editor delle carte.

## Installazione

1. Copia la cartella `custom_components/intesa` in `/config/custom_components/` (via Samba, SSH o File editor).
2. Riavvia Home Assistant (versione 2024.7 o successiva).
3. Impostazioni > Dispositivi e servizi > Aggiungi integrazione > Intesa.
4. Modifica la dashboard > Aggiungi scheda > cerca "Intesa" (oppure scheda manuale):

```yaml
type: custom:intesa-card
```

La scheda si carica da sola, senza aggiungere risorse. Il titolo ("Intesa" di base, mostrato nella schermata del PIN e sulle carte) si cambia dall'editor, in Impostazioni, oppure da YAML con `title: Il nostro gioco`, che ha la precedenza. Se non compare, svuota la cache del browser o dell'app.

L'icona a forma di cuore rosso dell'integrazione si vede in Dispositivi e servizi con Home Assistant 2026.3 o successivo (cartella `brand/`). Con versioni precedenti l'integrazione funziona uguale, ma senza icona.

## Come è organizzata la scheda

Dopo lo sblocco compare il **menu** con due pulsanti e un terzo piccolo in basso:

- **Inizia nuova partita**: rimescola i mazzi, svuota i Jolly messi da parte, sorteggia a caso chi comincia e va alla schermata di gioco. Se c'è una partita in corso chiede conferma. Se una partita è già iniziata compare anche "Riprendi la partita in corso".
- **Configura nuova partita**: le carte (livelli e Jolly, con interruttori, modifica e creazione) e la scheda "Segrete", che in testa ha il comportamento delle carte segrete.
- **Impostazioni** (ingranaggio): la parte tecnica, descritta sotto.

In ogni schermata il lucchetto in basso a destra blocca la scheda.

## Schermata di blocco

Mostra il tastierino del PIN. Se c'è un invito a cui rispondere, in alto compare solo un avviso ("Notifica per te, sblocca per continuare."): per rispondere bisogna sbloccare. Lo stesso avviso segnala una risposta al tuo invito. Il blocco vale per tutti i dispositivi: bloccare o sbloccare da uno si riflette sugli altri, e dopo 4 ore dall'ultimo sblocco (modificabile) scatta il blocco automatico.

## Menu e inviti

Nel menu, dopo lo sblocco, trovi il pulsante "Invita [nome] a giocare". Chi riceve l'invito vede in alto nel menu il riquadro in evidenza "ti invita a giocare" con Accetto / Non accetto, e chi ha invitato vede la risposta. L'invito scade dopo 12 ore. Le notifiche sul telefono arrivano comunque (vedi Impostazioni).

## Gioco

- In alto i quattro livelli formano una scala del calore: il livello attuale è in rilievo, quelli già attraversati restano colorati, quelli ancora da raggiungere sono sbiaditi, e una barra sotto passa dal verde al rosso. Ogni livello mostra quante carte avete completato. Scegli il livello toccandolo. Tocca il mazzo: la carta si scopre a caso tra quelle abilitate del livello, senza ripetizioni finché il mazzo non finisce.
- Il timer c'è solo se nel testo della carta è scritto un tempo (per esempio "2 minuti", "30 secondi", "un minuto"). In quel caso hai qualche secondo per leggere (impostabile), poi parte. Negli ultimi 10 secondi c'è un bip a ogni secondo, alla fine una tripla suoneria. "Avvia ora" salta l'attesa, "Pausa" ferma il timer.
- Quando peschi un Jolly puoi usarlo subito o metterlo da parte. I Jolly messi da parte sono elencati sotto, per Lui e per Lei, e si possono consultare in qualsiasi momento, anche con una carta in gioco: toccandone uno compare a schermo grande. Senza carta in gioco "Usa ora" lo gioca; con una carta in gioco "Usa sulla carta in gioco" lo consuma e lo mostra sotto la carta come "Jolly in uso".
- Quando avete finito toccate la carta: il turno passa all'altro. Con il timer acceso serve toccarla due volte. "Salta carta" scarta la carta senza cambiare turno. Mettere da parte un Jolly, o spenderne uno già in raccolta, non cambia il turno.
- "Nuova partita" e "Termina partita" sono in basso. "Termina partita" chiede se salvare le statistiche: le carte completate di ogni livello. Le carte saltate e i Jolly non contano. In fondo la sezione chiusa "Statistiche" mostra la partita in corso, i totali e le partite salvate, che si possono eliminare una per una. "Menu" riporta al menu senza perdere la partita.
- Il suono parte dopo il primo tocco sulla scheda (regola dei browser).

## Configura nuova partita

I quattro livelli, in ordine di calore: **Sguardi** (si parla e ci si guarda), **Tocchi** (ci si tocca: carezze, massaggi, baci), **Scintille** (ci si provoca e ci si stuzzica, a parole e con maliziose sfide) e **Fiamme** (ci si lascia andare, tutto è concesso nel rispetto dell'altro). In cima a ogni scheda dell'editor c'è una breve descrizione del livello.

- Per ogni livello e per i Jolly: interruttore per abilitare o disabilitare ogni carta, "Abilita tutte" e "Disabilita tutte", matita per modificare o eliminare una carta, "Nuova carta" in fondo, con un titolo facoltativo, valido per qualsiasi carta: nei Jolly il titolo è grande, in cima al corpo della carta; in tutte le altre (livelli e carte segrete) compare all'inizio del testo in grassetto. Se scrivi un tempo nel testo, il timer si attiva da solo.
- **Segrete**: ognuno scrive carte che l'altro non vedrà finché non escono. Scegli il livello e scrivi il testo: resta sul server e non viene più mostrato. Le carte segrete entrano nella prima metà del mazzo del loro livello; quando escono mostrano "Segreta di Lui/Lei", la carta ha un alone dorato e parte un jingle morbido con un battito di cuore (il file `frontend/secret.mp3`, sostituibile con un altro suono, se l'audio è attivo), poi passano nel mazzo normale. In testa alla scheda c'è l'opzione "Escono sempre all'altra persona": una carta segreta non esce mai a chi l'ha scritta; se nel livello restano solo carte proprie la scheda avvisa e restano nel mazzo fino al turno dell'altro. L'elenco mostra tutte le carte segrete con il testo nascosto, così si sa quante ce ne sono. Le carte che hai scritto tu hanno "Apri" (mostra il testo, solo a te) ed Elimina; quelle dell'altro restano nascoste e non si possono né leggere né eliminare. Con gli utenti abbinati il controllo lo fa il server; senza abbinamento vale la scelta Lui/Lei fatta nella scheda, quindi non protegge davvero. Il testo è protetto solo a livello di interfaccia: chi ha accesso a `.storage` di Home Assistant potrebbe comunque leggere i testi.

## Impostazioni (ingranaggio)

- **Generale**: titolo della scheda e nomi di lui e di lei. Il titolo si può anche forzare da YAML con `title: Il nostro gioco`, che ha la precedenza.
- **Gioco**: probabilità di Jolly a ogni pesca (15% di base) e secondi per leggere.
- **Audio e schermo** (solo per il dispositivo in uso): audio attivo o spento e schermo sempre acceso (serve https).
- **Utenti Home Assistant e notifiche** (serve un amministratore): abbina "Lui" e "Lei" ai rispettivi utenti, così la scheda sa chi la sta usando e firma le carte segrete con l'utente collegato; con un utente non abbinato compare il selettore "Sono: Lui / Lei" nella schermata di blocco. Scegli per ciascuno il servizio `notify` (di solito `notify.mobile_app_...`) che riceve gli inviti. Il testo di ogni notifica è racchiuso da due icone uguali, prima e dopo. La notifica di invito (all'altra persona) ha titolo "Giochiamo insieme?" e testo "💕 [nome] ti invita a giocare. Apri [titolo della scheda] per rispondere 💕"; se l'altra persona accetta, chi ha invitato riceve "❤️❤️‍🔥 [nome] ha accettato: vi aspetta una partita. ❤️❤️‍🔥", se rifiuta riceve "❤️‍🩹💔 [nome] per ora non può. Sarà per la prossima. ❤️‍🩹💔". Toccandole, aprono la pagina indicata in "Pagina aperta toccando la notifica" (di base `/love`). Ogni invito e risposta genera anche l'evento `intesa_invite` (campi `status` pending/accepted/declined, `from`, `to`, `from_name`, `to_name`) per le automazioni.
- **Blocco**: blocco automatico dopo N ore dallo sblocco (4 di base, 0 = mai) e PIN di 4 cifre (imposta, cambia, rimuovi). Dopo 5 tentativi sbagliati c'è una pausa di 60 secondi. È un blocco di privacy per la scheda, non sostituisce gli utenti di Home Assistant.

## Dati e più dispositivi

Mazzo, impostazioni, partita e statistiche sono salvati nel server (`.storage/intesa.data`). Telefono e tablet aperti sulla stessa scheda mostrano la stessa carta e lo stesso timer in tempo reale. Gli orologi dei dispositivi dovrebbero essere sincronizzati (di solito lo sono).

Le carte sono 109: 96 dei quattro livelli (24 per livello, 12 della prima versione e 12 di Complici) e 13 Jolly (con la "carta doccia" della prima versione).
