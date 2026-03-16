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

// 7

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

// 8
function operacoesDuasVariaveis() {
    let a = parseInt(prompt("Digite o primeiro valor inteiro:"));
    let b = parseInt(prompt("Digite o segundo valor inteiro:"));
    alert(
        "A soma dos valores: " + (a + b) +
        "\nO primeiro valor somado ao triplo do segundo: " + (a + 3 * b) +
        "\nA multiplicação dos dois valores: " + (a * b)
    );
}

// 9
function ordenarDoisNumeros() {
    let x = parseInt(prompt("Digite o primeiro número:"));
    let y = parseInt(prompt("Digite o segundo número:"));
    let ordem = x > y ? [x, y] : [y, x];
    alert("Valores em ordem decrescente: " + ordem.join(", "));
}

// 10
function folhaPagamentoSimplificada() {
    let nome = prompt("Nome do funcionário:");
    let salario = parseFloat(prompt("Salário bruto:"));
    let descontoINSS = salario * 0.08;
    let salarioLiquido = salario - descontoINSS;
    alert(
        "Nome: " + nome +
        "\nSalário bruto: R$ " + salario.toFixed(2) +
        "\nDesconto INSS (8%): R$ " + descontoINSS.toFixed(2) +
        "\nSalário líquido: R$ " + salarioLiquido.toFixed(2)
    );
}


// 11
function folhaPagamentoDescontoVariavel() {
    let nome = prompt("Nome do funcionário:");
    let salario = parseFloat(prompt("Salário bruto:"));
    let desconto = 0;
    if (salario <= 1500) {
        desconto = salario * 0.08;
    } else if (salario <= 3000) {
        desconto = salario * 0.085;
    } else {
        desconto = salario * 0.09;
    }
    let salarioLiquido = salario - desconto;
    alert(
        "Nome: " + nome +
        "\nSalário bruto: R$ " + salario.toFixed(2) +
        "\nDesconto INSS: R$ " + desconto.toFixed(2) +
        "\nSalário líquido: R$ " + salarioLiquido.toFixed(2)
    );
}


