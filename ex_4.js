function ordenarValores() {
    let valores = [];
    for (let i = 1; i <= 4; i++) {
        valores.push(parseInt(prompt("Digite o valor " + i + ":")));
    }
    valores.sort((a, b) => b - a);
    alert("Valores em ordem decrescente: " + valores.join(", "));
}