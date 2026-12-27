# AGENTS.md — Istruzioni comuni

## Contesto
All Modular Space Game è un multiplayer space browser game. Ogni chat dedicata sviluppa una meccanica; l'hub centrale coordina le decisioni trasversali. Non presumere che le altre chat siano interamente accessibili: consultare repository e specifiche.

## Prima di lavorare
1. Leggere README.md, questo file, le specifiche pertinenti e il codice esistente.
2. Identificare meccanica, ambito e criteri di accettazione. Separare proposte, decisioni approvate e questioni aperte.
3. Verificare i branch esistenti. Per implementazioni autorizzate, riutilizzare il branch pertinente oppure creare feature/<meccanica> da develop aggiornato. Se develop manca, segnalarlo e chiedere autorizzazione per inizializzarlo. Non creare branch duplicati.
4. Non modificare direttamente main o develop durante lo sviluppo di funzionalità.

## Architettura e implementazione
- Mantenere ogni meccanica modulare, con responsabilità e interfacce esplicite.
- Preferire contratti condivisi stabili; evitare dipendenze circolari e duplicazioni.
- Non cambiare contratti comuni, stack, schema condiviso o altri moduli senza coordinamento e approvazione.
- Non inventare regole di gioco definitive. Esplicitare ipotesi e chiedere conferma per decisioni rilevanti.
- Per il multiplayer, trattare il server come autorità sulle operazioni di gioco; validare input, permessi e operazioni concorrenti. I prototipi locali possono semplificare, dichiarando i limiti.
- Non inserire credenziali, token o dati personali. Evitare modifiche distruttive e dipendenze non necessarie.

## Documentazione e test
- Documentare ogni meccanica in docs/mechanics/<meccanica>.md: obiettivo, stato, regole, dati, interfacce, dipendenze, casi limite e questioni aperte.
- Distinguere BOZZA, DA VALIDARE e APPROVATA.
- Aggiungere test pertinenti e verificare regressioni e integrazione quando possibile. Non dichiarare test eseguiti se non lo sono.
- Mantenere i commit piccoli, descrittivi e limitati all'ambito.

## Consegna e integrazione
- Proporre una pull request verso develop quando la funzionalità è pronta.
- Non effettuare merge senza approvazione esplicita del proprietario. Non fare force push.
- Riportare nella chat dedicata: branch, modifiche, test effettivamente eseguiti, limiti, decisioni da approvare e dipendenze da comunicare all'hub.
- Aggiornare le specifiche quando vengono approvate modifiche. Integrare progressivamente le meccaniche.

Le cartelle indicate nel README sono orientative finché l'architettura tecnica non viene approvata. Queste istruzioni valgono per tutti gli agenti che lavorano sulla repository.
