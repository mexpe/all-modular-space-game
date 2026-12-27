# Strutture modulari
## Stato
APPROVATA: direzione 2D, costruzione a blocchi 1x1, scheletro grigio (anche corridoio), motori blu, cargo giallo, scudi neri.
DA VALIDARE: editor locale 20x22, gomma, annullamento, esempio e contatori.
BOZZA: danni localizzati, separazione fisica, recupero di componenti integri o danneggiati.
## Obiettivo e regole
Costruire liberamente su griglia. Una cella contiene al massimo un blocco; il posizionamento sostituisce il precedente. Nessun vincolo di connessione nella v0.1.
## Dati e interfacce
Array di 440 celle, -1 vuoto, 0 scheletro, 1 motore, 2 cargo, 3 scudo. Modello locale provvisorio, non contratto condiviso. Editor HTML/JS senza dipendenze.
## Dipendenze e limiti
Browser moderno. Nessun server, persistenza, fisica, danni o multiplayer. Celle fuori griglia ignorate; annullamento per gesto, massimo 80 snapshot.
## Questioni aperte
Dimensioni variabili, regole di connettività, ancoraggio dei moduli, integrità, collisioni, recupero, autorità server e contratti comuni da coordinare con hub.
## Accettazione
Griglia vuota, quattro tipi colorati, posa singola e trascinamento, gomma, annullamento, esempio e contatori coerenti.
