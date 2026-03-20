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
