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