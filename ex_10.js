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