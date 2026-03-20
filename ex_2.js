function contagemRegressiva() {
    let inicio = 10;
    let mensagem = "";
    for (let i = inicio; i >= 0; i--) {
        mensagem += i + "\n";
    }
    mensagem += "Lançamento!";
    alert(mensagem);
}