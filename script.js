const botaoTema = document.getElementById("botao-tema");

// Recupera a preferência salva
const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "escuro") {
    document.body.classList.add("escuro");
}

// Atualiza o texto do botão
function atualizarBotaoTema() {
    const modoEscuro = document.body.classList.contains("escuro");

    botaoTema.textContent = modoEscuro
        ? "Modo claro"
        : "Modo escuro";
}

atualizarBotaoTema();

// Alterna e salva o tema
botaoTema.addEventListener("click", function() {
    document.body.classList.toggle("escuro");

    const modoEscuro = document.body.classList.contains("escuro");

    localStorage.setItem("tema", modoEscuro ? "escuro" : "claro");

    atualizarBotaoTema();
});


const botaoFonte = document.getElementById("aumentar-fonte");

// Recupera a preferência salva
const fonteSalva = localStorage.getItem("fonte-grande");

if (fonteSalva === "sim") {
    document.documentElement.classList.add("fonte-grande");
}

function atualizarBotaoFonte() {
    const fonteGrande = document.documentElement.classList.contains("fonte-grande");

    botaoFonte.textContent = fonteGrande ? "A-" : "A+";
    botaoFonte.setAttribute("aria-pressed", String(fonteGrande));
}

atualizarBotaoFonte();

botaoFonte.addEventListener("click", function() {
    document.documentElement.classList.toggle("fonte-grande");

    const fonteGrande = document.documentElement.classList.contains("fonte-grande");

    localStorage.setItem("fonte-grande", fonteGrande ? "sim" : "nao");

    atualizarBotaoFonte();
});



