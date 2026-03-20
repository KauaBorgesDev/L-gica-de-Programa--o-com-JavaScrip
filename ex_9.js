function ordenarDoisNumeros() {
    let x = parseInt(prompt("Digite o primeiro número:"));
    let y = parseInt(prompt("Digite o segundo número:"));
    let ordem = x > y ? [x, y] : [y, x];
    alert("Valores em ordem decrescente: " + ordem.join(", "));
}