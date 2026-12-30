# Backlog delle meccaniche di gioco
Aggiornato al 30 dicembre 2026 — prototipo 2D v0.19.
Registro evolutivo, non calendario vincolante. Gli stati descrivono il prototipo locale, non il gioco multiplayer definitivo. I test manuali riferiti dal giocatore non equivalgono a test automatici.

Legenda: [I] implementata; [A] approvata; [P] proposta da validare; [M] parziale.

## 1. Costruzione e struttura
- [I] STR-01 Griglia modulare, scheletro calpestabile, cabina, corazza fisica, motori e cargo.
- [I] STR-02 Collegamenti ortogonali e separazione delle sezioni prive di supporto.
- [I] STR-03 Cargo multicella indivisibile, inventario unico.
- [I] STR-04 Recupero e installazione dei moduli.
- [M] STR-05 Vincoli strutturali completi anche dopo distruzione o smontaggio; verificare tutti i casi limite.
- [P] STR-06 Dimensioni e forme aggiuntive dei moduli.
- [P] STR-07 Moduli abitabili specializzati.

## 2. Volo e fisica
- [I] VOL-01 Cabina autonoma, rotazione, joystick, accelerazione e decelerazione fluide.
- [I] VOL-02 Motori da 9 unità, velocità P/C se P>=C, eccezioni cabina autonoma.
- [I] VOL-03 Scarichi rettilinei e colonne di motori, blocco della spinta se ostruiti.
- [I] VOL-04 Collisioni con rimbalzo in base alla massa in celle.
- [I] VOL-05 Frammenti con velocità ereditata, spinta e rotazione smorzate.
- [P] VOL-06 Danni da collisione e navigazione tra asteroidi.
- [P] VOL-07 Propulsori laterali e bilanciamento definitivo.

## 3. Combattimento e danni
- [I] DAN-01 Danno localizzato, HP per modulo, corazza fisica, proiettili.
- [I] DAN-02 Cabina indistruttibile disabilitata da un colpo diretto, espulsione.
- [M] DAN-03 Espulsione attraverso la breccia effettiva del colpo; prototipo usa una direzione libera.
- [I] DAN-04 Distruzione cargo e dispersione recuperabile del 100% delle risorse.
- [P] DAN-05 Moduli arma dedicati, bilanciamento arma base, munizioni, energia.
- [P] DAN-06 Scudi energetici eventuali, distinti dalla corazza fisica.

## 4. Recupero e inventari
- [I] REC-01 Smontaggio manuale dalla cabina della propria nave.
- [I] REC-02 Laser base per staccare moduli 1x1 dai relitti senza cabina; conserva sezioni dipendenti.
- [I] REC-03 Acquisizione relitti tramite cabina e scheletro esposto.
- [I] REC-04 Inventari connessi, trasferimenti e raccolta risorse disperse.
- [I] REC-05 Cargo direttamente collegabili alla cabina su tutti i lati, anche se non trainabili.
- [P] REC-06 Laser avanzati, portata, energia, tempi definitivi.
- [P] REC-07 Permessi multiplayer, proprietà, cattura e accesso ai relitti; regola concordata: smontaggio solo se cabina propria o assente.

## 5. Riparazioni
- [I] RIP-01 Riparazione dalla cabina dei moduli connessi: 25 HP per click, una risorsa, anche cabina disabilitata.
- [P] RIP-02 Riparazione manuale con omino in prossimità, anche sui relitti e senza cabina operativa.
- [P] RIP-03 Inventario personale e trasporto fisico dei materiali.
- [P] RIP-04 Console di riparazione abitabile 1x1, controllo della struttura collegata, ruolo equipaggio.
- [P] RIP-05 Modulo autoriparazione, raggio limitato, consumo risorse ed energia, velocità inferiore alla manuale.
- [P] RIP-06 Riparazioni extraveicolari.
- Decisioni aperte: fonte risorse per RIP-02 nel primo test (proposta: inventari della propria nave); mantenere o trasferire la riparazione remota della cabina alla console; portata, energia e priorità automatiche.

## 6. Omino ed esplorazione
- [I] EXP-01 Alzarsi dalla cabina, movimento su scheletro, zoom e ritorno al posto pilota.
- [I] EXP-02 Attraversamento del ponte ed esplorazione degli scheletri dei relitti.
- [P] EXP-03 Postazioni interattive e accesso fisico ai cargo.
- [P] EXP-04 Sale motori e altri moduli abitabili.
- [P] EXP-05 Porte, compartimenti e portelloni blindati.
- [P] EXP-06 Camera di compensazione, tuta e uscita nello spazio (EVA).
- [P] EXP-07 Recupero risorse dall'esterno.
- [P] EXP-08 Ossigeno, salute, energia e crafting.

## 7. Attracco
- [I] ATT-01 Ponte fisico turchese 1x1 retratto, recuperabile, installabile sullo scheletro, riparabile e distruttibile a riposo.
- [I] ATT-02 Ponte telescopico snodabile, due estremità 1x1, corridoio stretto, estensione di test fino a cinque celle, scheletro esposto su entrambe le navi.
- [M] ATT-03 Attracco senza fusione delle navi; blocco provvisorio del movimento e dei comandi incompatibili.
- [P] ATT-04 Distruzione del ponte esteso, conseguenze per l'omino al suo interno, sgancio in sicurezza.
- [P] ATT-05 Interazione con corazza/scudi, limiti definitivi di estensione, massa e costi.

## 8. Integrazione e multiplayer
- [M] INT-01 Prototipo 3D separato: raggiungere parità funzionale con il 2D e correggere glitch grafici.
- [P] INT-02 Contratti condivisi, server autorevole, validazione azioni, concorrenza, permessi, persistenza.
- [P] INT-03 Equipaggi multiplayer, ruoli pilota/tecnico e interazioni simultanee.
- [P] INT-04 Test automatici delle meccaniche, bilanciamento e integrazione su develop tramite PR.
- [P] INT-05 Pubblicazione contemporanea dei prototipi 2D e 3D.

## 9. Estrazione mineraria (MIN)
- [P] MIN-01 Generazione asteroidi di forme e dimensioni differenti.
- [P] MIN-02 Composizione mineraria: tipi e quantità di minerali differenti.
- [P] MIN-03 Riserve minerarie esauribili.
- [P] MIN-04 Estrazione sul posto; dipende da MIN-02 e MIN-03.
- [P] MIN-05 Scavo progressivo con modifica della forma dell'asteroide (proposta da validare); dipende da MIN-01 e MIN-04.
- [P] MIN-06 Raccolta e immagazzinamento dei minerali estratti; riutilizza REC-04 e dipende da MIN-04.
- Obiettivo composto: estrarre sul posto oppure trasportare l'asteroide con una nave di dimensioni e potenza adeguate (MIN-01/02/03/04/06 + FIS-01/02/03/04).
- Aperti: strumenti di estrazione, distribuzione dei minerali, geometria dello scavo, modalità di raccolta.

## 10. Interazioni fisiche (FIS)
- [P] FIS-01 Massa degli oggetti esterni trasportabili; unità e relazione con le celle da definire.
- [P] FIS-02 Aggancio fisico di oggetti esterni; meccanismo e vincoli dimensionali da definire.
- [P] FIS-03 Trasporto di carichi esterni, subordinato a dimensioni e potenza adeguate della nave; dipende da FIS-01/02 e VOL-02. Non modifica ancora la formula approvata per la nave.
- [P] FIS-04 Sgancio dei carichi esterni; dipende da FIS-02.
- Riutilizzo potenziale: asteroidi, relitti, container e altri oggetti.

## 11. Produzione (PROD)
- [P] PROD-01 Ricette di costruzione dei moduli: materiali e quantità richiesti.
- [P] PROD-02 Verifica disponibilità materiali; riutilizza REC-04.
- [P] PROD-03 Consumo dei materiali per produzione; dipende da PROD-01/02.
- [P] PROD-04 Produzione di un nuovo modulo; dipende da PROD-01/02/03.
- [P] PROD-05 Deposito e recupero dei moduli prodotti; riutilizza STR-04.
- Obiettivo composto: costruire moduli usando risorse, anche provenienti dal mining (MIN-06). Dettaglio del crafting già citato in EXP-08.
- Aperti: macchinari, raffinazione eventuale, tempi, energia, ricette e luogo di produzione.

## 12. Economia e commercio (ECO)
- [P] ECO-01 Valuta di gioco (proposta per gli acquisti).
- [P] ECO-02 Saldo del giocatore; dipende da ECO-01.
- [P] ECO-03 Prezzo dei prodotti.
- [P] ECO-04 Disponibilità dei prodotti acquistabili.
- [P] ECO-05 Transazione di acquisto con verifica e aggiornamento coerente di saldo e disponibilità; dipende da ECO-02/03/04.
- [P] ECO-06 Consegna del modulo acquistato; dipende da ECO-05 e riutilizza STR-04 e potenzialmente PROD-05.
- Obiettivo composto: acquistare moduli come alternativa alla produzione o al recupero.
- Aperti: valuta o baratto, venditori, mercato tra giocatori, prezzi, consegna e vendita di risorse/moduli. Nessuna regola economica definitiva approvata.

## Roadmap indicativa (da confermare)
0.20 RIP-02; 0.21 RIP-03; 0.22 EXP-03; 0.23 RIP-04; 0.24 RIP-05; 0.25 porte e compartimenti; 0.26 portelloni blindati; 0.27 EVA; 0.28 RIP-06. L'ordine è modificabile.

## Manutenzione
Aggiornare stato e decisioni dopo ogni versione e collaudo; non cancellare le idee rinviate. Distinguere le proposte dalle regole approvate. Questo registro riguarda soprattutto la meccanica delle strutture modulari e non pretende di coprire tutte le future meccaniche del gioco.

Per le nuove idee: scomporre in meccaniche elementari riutilizzabili e collaudabili, evitare duplicati, registrare dipendenze e conservare l'obiettivo composto. Non trasformare dettagli ipotetici in regole approvate.
