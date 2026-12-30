# Interfaccia mobile 2D — DA VALIDARE

Obiettivo: liberare la visuale mantenendo le meccaniche del prototipo.

HUD compatto (velocità e HP), joystick 110 px, inventario, menu strumenti con debug e statistiche. Le azioni contestuali riusano le funzioni esistenti: inventario, interni, riparazione, smontaggio, ponte, aggancio, laser e acquisizione. Il pinch modifica la scala della visuale fra 0,65 e 3, senza modificare le coordinate del mondo. I tocchi durante il pinch non attivano azioni; in modalità arma il gesto è riservato al tiro.

Dipendenze: flight.html, stato dei moduli, selezione, modalità operative. Nessuna nuova regola multiplayer o modifica al mondo vuoto.

Da validare su smartphone: tap cabina, menu, joystick, pinch, annullamento modalità, inventario, ingresso/uscita interni; con moduli di prova verificare tutte le azioni contestuali e le coordinate dopo zoom. Nessun test browser eseguito in questa sessione.
