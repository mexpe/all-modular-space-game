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

## 13. Spunti creativi (CRE)
Incubatore di idee, non regole approvate né impegni di sviluppo. Conservare gli obiettivi composti; prima di promuoverli nel backlog operativo, scomporli in meccaniche elementari, riutilizzare gli ID esistenti e registrare le dipendenze.

### Professioni e specializzazioni
- [P] CRE-01 Minatore: scanner minerari, trivelle, laser estrattivi, giacimenti rari (MIN, FIS).
- [P] CRE-02 Recuperatore: segnali di soccorso, relitti pericolosi, componenti tecnologici rari (REC, EXP, RIP).
- [P] CRE-03 Industriale: raffinazione, catene produttive, magazzini, automazione (PROD, MIN).
- [P] CRE-04 Trasportatore: contratti di consegna, rimorchiatori, assicurazioni, scorte armate (FIS, ECO).
- [P] CRE-05 Tecnico e soccorritore: officine mobili, richieste di soccorso, rifornimento, rimorchio (RIP, ATT, FIS).
- [P] CRE-06 Esploratore: radar, sensori, cartografia, vendita di coordinate, scoperta di giacimenti, relitti, stazioni e fenomeni spaziali.
- [P] CRE-07 Combattente: taglie, torrette, munizioni, difese, contratti di protezione (DAN).
- [P] CRE-08 Pirata: immobilizzazione, abbordaggio, sottrazione risorse, cattura, sicurezza interna, porte blindate, reputazione criminale (DAN, ATT, REC, EXP).
- [P] CRE-09 Commerciante: domanda e offerta, mercati locali, rivendita, ordini di acquisto, contratti (ECO).
- [P] CRE-10 Costruttore di stazioni: strutture permanenti, cantieri, basi minerarie, centri commerciali, generatori, alloggi, depositi, attracchi multipli, proprietà condivise (STR, ATT, PROD).

### Fondamenta trasversali candidate
- [P] CRE-11 Produzione di energia.
- [P] CRE-12 Distribuzione energetica e interruzioni locali.
- [P] CRE-13 Rilevamento a distanza.
- [P] CRE-14 Azioni temporizzate riutilizzabili (esiste già un esempio nel laser REC-02).
- [P] CRE-15 Trasferimento automatico delle risorse (estensione REC-04).
- [P] CRE-16 Proprietà e autorizzazioni (estensione REC-07 e INT-02).
- [P] CRE-17 Contratti tra giocatori.
- [P] CRE-18 Controllo remoto di droni, torrette e macchinari.
- [P] CRE-19 Ambiente pressurizzato, ossigeno e danni interni (EXP-08).
- [P] CRE-20 Automazione programmabile.
- [P] CRE-21 Comunicazioni e coordinamento.
- [P] CRE-22 Ancoraggio di strutture (distinto dall'aggancio di carichi FIS-02).

### Scenari emergenti da conservare
- [P] CRE-23 Rapina mineraria: perdita di propulsione e sgancio del carico per fuggire (MIN, FIS, VOL, DAN).
- [P] CRE-24 Soccorso a nave immobilizzata: attracco, accesso fisico, riparazione dei motori superstiti (ATT, EXP, RIP).
- [P] CRE-25 Fabbrica mobile: estrazione, raffinazione e produzione a bordo (MIN, PROD, CRE-11/12/15).
- [P] CRE-26 Battaglia interna: pilota, tecnico e difensore collaborano durante un abbordaggio (INT-03, ATT, RIP, EXP-05).
- [P] CRE-27 Cantiere di recupero: accumulo relitti, smontaggio, riparazione e rivendita di moduli usati (REC, RIP, ECO).
- [P] CRE-28 Comunità nomade: più navi collegate temporaneamente in una struttura abitabile, separabili per il viaggio (ATT, EXP, INT).

### Visione di progressione (non obbligatoria)
- [P] CRE-29 Cabina iniziale -> recupero primi moduli -> prima nave operativa -> specializzazione -> equipaggio -> infrastrutture permanenti e flotta. Nessuna classe obbligatoria.
- [P] CRE-30 Ciclo economico: estrazione -> materie prime -> produzione -> commercio e trasporto -> costruzione -> combattimento e danni -> recupero e riparazione -> reimmissione delle risorse e dei moduli nel ciclo.
- Visione generale: nave come veicolo, strumento di lavoro, abitazione, fabbrica e base operativa.

## Roadmap indicativa (da confermare)
0.20 RIP-02; 0.21 RIP-03; 0.22 EXP-03; 0.23 RIP-04; 0.24 RIP-05; 0.25 porte e compartimenti; 0.26 portelloni blindati; 0.27 EVA; 0.28 RIP-06. L'ordine è modificabile.

## Manutenzione
Aggiornare stato e decisioni dopo ogni versione e collaudo; non cancellare le idee rinviate. Distinguere le proposte dalle regole approvate. Questo registro riguarda soprattutto la meccanica delle strutture modulari e non pretende di coprire tutte le future meccaniche del gioco.

Per le nuove idee: scomporre in meccaniche elementari riutilizzabili e collaudabili, evitare duplicati, registrare dipendenze e conservare l'obiettivo composto. Non trasformare dettagli ipotetici in regole approvate.
