function operacoesDuasVariaveis() {
    let a = parseInt(prompt("Digite o primeiro valor inteiro:"));
    let b = parseInt(prompt("Digite o segundo valor inteiro:"));
    alert(
        "A soma dos valores: " + (a + b) +
        "\nO primeiro valor somado ao triplo do segundo: " + (a + 3 * b) +
        "\nA multiplicação dos dois valores: " + (a * b)
    );
}