const formulario = document.getElementById("formulario-login");
const mensagem = document.getElementById("mensagem-login");

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    mensagem.textContent =
        "Esta é uma demonstração. Nenhum login foi realizado.";
});

const botaoSenha = document.getElementById("mostrar-senha");
const campoSenha = document.getElementById("senha");

botaoSenha.addEventListener("click", function() {
    const senhaVisivel = campoSenha.type === "text";

    campoSenha.type = senhaVisivel ? "password" : "text";

    botaoSenha.textContent = senhaVisivel
        ? "Mostrar senha"
        : "Ocultar senha";

    botaoSenha.setAttribute("aria-pressed", String(!senhaVisivel));
});

const botaoTemaLogin = document.getElementById("botao-tema");

// Recupera o tema salvo na página principal
const temaSalvoLogin = localStorage.getItem("tema");

if (temaSalvoLogin === "escuro") {
    document.body.classList.add("escuro");
}

function atualizarTemaLogin() {
    const modoEscuro = document.body.classList.contains("escuro");

    botaoTemaLogin.textContent = modoEscuro
        ? "Modo claro"
        : "Modo escuro";
}

atualizarTemaLogin();

botaoTemaLogin.addEventListener("click", function() {
    document.body.classList.toggle("escuro");

    const modoEscuro = document.body.classList.contains("escuro");

    localStorage.setItem("tema", modoEscuro ? "escuro" : "claro");

    atualizarTemaLogin();
});

const botaoFonteLogin = document.getElementById("aumentar-fonte");

const fonteSalvaLogin = localStorage.getItem("fonte-grande");

if (fonteSalvaLogin === "sim") {
    document.documentElement.classList.add("fonte-grande");
}

function atualizarFonteLogin() {
    const fonteGrande = document.documentElement.classList.contains("fonte-grande");

    botaoFonteLogin.textContent = fonteGrande ? "A-" : "A+";
    botaoFonteLogin.setAttribute("aria-pressed", String(fonteGrande));
}

atualizarFonteLogin();

botaoFonteLogin.addEventListener("click", function() {
    document.documentElement.classList.toggle("fonte-grande");

    const fonteGrande = document.documentElement.classList.contains("fonte-grande");

    localStorage.setItem("fonte-grande", fonteGrande ? "sim" : "nao");

    atualizarFonteLogin();
});
