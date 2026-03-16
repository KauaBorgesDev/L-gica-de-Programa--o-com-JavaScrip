//1
function somarNumeros() {
    let soma = 0;
    let continuar = true;
    while (continuar) {
        let numero = parseFloat(prompt("Digite um número (ou '0' para encerrar):"));
        if (numero === 0) break;
        if (!isNaN(numero)) {
            soma += numero;
        } else {
            alert("Por favor, digite um número válido.");
        }
        continuar = confirm("Deseja adicionar mais números?");
    }
    alert("A soma dos números é: " + soma);
}

