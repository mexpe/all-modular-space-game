# Esperimento isometrico — DA VALIDARE
Branch experiment/isometric, derivato da feature/modular-structures.
Prima fase: cantiere navale editor-v02.js, Canvas 2D, griglia logica invariata 20x22. Proiezione affine con rapporto 2:1, facce laterali alte 9 pixel, colori esistenti, ordinamento per profondità e selezione inversa delle celle e delle facce. Nessuna dipendenza aggiuntiva. Le regole di costruzione, connettività e propulsione restano quelle esistenti.
Verifica manuale: nave esempio, posa e rimozione, cargo 1–4, spostamento, annullamento, selezione touch, motori e componenti scollegati. Test automatici in tests/modular-structures/isometric.test.js (node --test).
Limiti: prima fase solo cantiere; flight.html invariato, quindi volo, combattimento e ponti ancora 2D. Zoom e pan non implementati. Ordinamento e picking da verificare visivamente per configurazioni multicella complesse. Nessun merge.
