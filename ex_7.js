function sistemaPrecosPizzaria() {
    const precos = {
        'a': 25.50, 
        'b': 22.00, 
        'c': 23.50, 
        'd': 28.00,
        'e': 30.00, 
        'f': 35.00, 
        'g': 32.00, 
        'h': 38.00, 
        'i': 40.00, 
    };
    const sabores = {
        'a': 'Calabresa',
        'b': 'Mussarela',
        'c': 'Marguerita',
        'd': 'Portuguesa',
        'e': 'Frango com Catupiry',
        'f': 'Quatro Queijos',
        'g': 'Bacon',
        'h': 'Especial',
        'i': 'Premium',
    };
    let codigo = prompt("Digite o código do sabor da pizza (a-i):").toLowerCase();
    if (precos[codigo]) {
        alert("Sabor: " + sabores[codigo] + "\nPreço: R$ " + precos[codigo].toFixed(2));
    } else {
        alert("Código inválido.");
    }
}