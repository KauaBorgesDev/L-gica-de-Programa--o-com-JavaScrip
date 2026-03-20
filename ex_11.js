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
