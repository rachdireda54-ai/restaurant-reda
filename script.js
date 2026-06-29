function validerCommande() {
    var nom = document.getElementById('nom-client').value.trim();
    var tel = document.getElementById('tel-client').value.trim();

    if (nom === "" || tel === "") {
        alert("S'il vous plaît, entrez votre Nom et Téléphone !");
        return;
    }

    var total = 0;
    var detailCommande = [];

    var qtePizza = parseInt(document.getElementById('qte-pizza').value) || 0;
    var qteTacos = parseInt(document.getElementById('qte-tacos').value) || 0;
    var qteBurger = parseInt(document.getElementById('qte-burger').value) || 0;
    var qteCoca = parseInt(document.getElementById('qte-coca').value) || 0;

    if (qtePizza > 0) {
        total += 50 * qtePizza;
        detailCommande.push(`🍕 Pizza x${qtePizza}`);
    }

    if (qteTacos > 0) {
        total += 40 * qteTacos;
        detailCommande.push(`🌮 Tacos x${qteTacos}`);
    }

    if (qteBurger > 0) {
        total += 45 * qteBurger;
        detailCommande.push(`🍔 Burger x${qteBurger}`);
    }

    if (qteCoca > 0) {
        total += 10 * qteCoca;
        detailCommande.push(`🥤 Coca x${qteCoca}`);
    }

    if (total === 0) {
        alert("S'il vous plaît, choisissez au moins un repas !");
        return;
    }

    // هنا تما تعديل الألوان: العناوين بالأحمر والمعلومات بالأسود الداكن
    var ticketHtml = `
        <div style="background-color: white; max-width: 420px; margin: 35px auto; padding: 25px; border-radius: 12px; border: 3px dashed #c0392b; text-align: left; box-shadow: 0 10px 20px rgba(0,0,0,0.5);">
            <h3 style="color: #c0392b; text-align: center; margin-top: 0; font-size: 22px;">🛑 Commande Confirmée</h3>
            
            <p style="color: #000000; font-size: 16px; margin: 8px 0;"><strong style="color: #c0392b;">Nom:</strong> ${nom}</p>
            <p style="color: #000000; font-size: 16px; margin: 8px 0;"><strong style="color: #c0392b;">Téléphone:</strong> ${tel}</p>
            
            <hr style="border: 1px dashed #c0392b; margin: 15px 0;">
            
            <p style="color: #000000; font-size: 16px;"><strong style="color: #c0392b;">Détails:</strong> ${detailCommande.join(' + ')}</p>
            
            <h3 style="color: #c0392b; text-align: center; margin-bottom: 0; font-size: 24px; background: #f9ebea; padding: 10px; border-radius: 5px;">Total à payer: ${total} DH</h3>
        </div>
    `;

    document.getElementById('ticket-facture').innerHTML = ticketHtml;
}