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

//2
function contagemRegressiva() {
    let inicio = 10;
    let mensagem = "";
    for (let i = inicio; i >= 0; i--) {
        mensagem += i + "\n";
    }
    mensagem += "Lançamento!";
    alert(mensagem);
}

