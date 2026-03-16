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

// 3
function balancoFinanceiro() {
    let ganho = parseFloat(prompt("Informe o ganho bruto anual:"));
    let gasto = parseFloat(prompt("Informe o gasto anual:"));
    let saldo = ganho - gasto;
    let resultado = saldo >= 0 ? "Lucro" : "Prejuízo";
    alert(
        "Ganho bruto anual: " + ganho +
        "\nGasto anual: " + gasto +
        "\nSaldo financeiro anual: " + saldo +
        "\nResultado: " + resultado
    );
}

// 4
function ordenarValores() {
    let valores = [];
    for (let i = 1; i <= 4; i++) {
        valores.push(parseInt(prompt("Digite o valor " + i + ":")));
    }
    valores.sort((a, b) => b - a);
    alert("Valores em ordem decrescente: " + valores.join(", "));
}

// 5
function transformarParImpar() {
    let numero = parseInt(prompt("Digite um número:"));
    if (numero % 2 === 0) {
        numero += 1;
        alert("O número transformado em ímpar é: " + numero);
    } else {
        alert("O número já é ímpar: " + numero);
    }
}

// 6
function verificarLetra() {
    let letra = prompt("Digite uma letra:").toLowerCase();
    if ("aeiou".includes(letra)) {
        alert("Vogal");
    } else if (letra.match(/[a-z]/)) {
        alert("Consoante");
    } else {
        alert("Não é uma letra válida.");
    }
}

