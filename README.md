# All Modular Space Game

Progetto di un multiplayer space browser game, organizzato per meccaniche indipendenti e integrate progressivamente in un'unica repository.

## Stato
Progettazione iniziale. Stack tecnologico, database, gameplay dettagliato e modalità di distribuzione ancora da definire.

## Organizzazione
L'hub centrale del progetto ChatGPT coordina le decisioni; le chat dedicate progettano e sviluppano le singole meccaniche. GitHub è il riferimento condiviso per codice, documentazione e decisioni approvate.

Struttura indicativa, da creare quando necessaria:
- `docs/mechanics/`: specifiche delle meccaniche.
- `docs/architecture/`: contratti e decisioni architetturali.
- `backend/`: logica server organizzata per modulo.
- `frontend/`: interfaccia e prototipi.
- `shared/`: contratti e modelli condivisi.
- `database/`: schema e migrazioni.
- `tests/`: test e simulazioni.

## Flusso Git
- `main`: versione stabile.
- `develop`: integrazione delle funzionalità.
- `feature/<meccanica>`: sviluppo isolato, a partire da develop.

Ogni funzionalità viene documentata, testata e proposta tramite pull request verso develop. Il merge richiede approvazione del proprietario. Integrare progressivamente, senza aspettare la fine del progetto.

## Contribuire
Leggere [AGENTS.md](AGENTS.md) prima di intervenire. Le idee non approvate non costituiscono requisiti definitivi. Non introdurre segreti o credenziali nella repository.
