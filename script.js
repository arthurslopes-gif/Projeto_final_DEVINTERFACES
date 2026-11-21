
const botaoTema = document.getElementById("botao-tema");

botaoTema.onclick = function() {
    document.body.classList.toggle("escuro");

    if (document.body.classList.contains("escuro")) {
        botaoTema.textContent = "Modo claro";
    } else {
        botaoTema.textContent = "Modo escuro";
    }
};


// Encontra o botão de aumentar fonte
const botaoFonte = document.getElementById("aumentar-fonte");

// Executa quando o usuário clica
botaoFonte.addEventListener("click", function() {

    // Adiciona ou remove a classe no HTML
    document.documentElement.classList.toggle("fonte-grande");

    // Verifica se a fonte está aumentada
    if (document.documentElement.classList.contains("fonte-grande")) {
        botaoFonte.textContent = "Tamanho normal";
        botaoFonte.setAttribute("aria-pressed", "true");
    } else {
        botaoFonte.textContent = "Aumentar fonte";
        botaoFonte.setAttribute("aria-pressed", "false");
    }

});


