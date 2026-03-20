function transformarParImpar() {
    let numero = parseInt(prompt("Digite um número:"));
    if (numero % 2 === 0) {
        numero += 1;
        alert("O número transformado em ímpar é: " + numero);
    } else {
        alert("O número já é ímpar: " + numero);
    }
}