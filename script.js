const botaoTema = document.getElementById("botao-tema");

// Atualizar o texto do botão
function atualizarBotaoTema() {
    const modoEscuro = document.body.classList.contains("escuro");

    botaoTema.textContent = modoEscuro
        ? "Modo claro"
        : "Modo escuro";
}

atualizarBotaoTema();

// Alternar e salvar o tema
botaoTema.addEventListener("click", function() {
    document.body.classList.toggle("escuro");

    const modoEscuro = document.body.classList.contains("escuro");

    localStorage.setItem("tema", modoEscuro ? "escuro" : "claro");

    atualizarBotaoTema();
});

// Controle de pausa do carrossel

const carrossel = bootstrap.Carousel.getOrCreateInstance(
    document.getElementById("carrosselMusicas")
);

const botaoPausa = document.getElementById("pausar-carrossel");

let pausado = false;

botaoPausa.addEventListener("click", function() {
    if (pausado) {
        carrossel.cycle();
        botaoPausa.textContent = "Pausar carrossel";
    } else {
        carrossel.pause();
        botaoPausa.textContent = "Reproduzir carrossel";
    }

    pausado = !pausado;
});

// Barra de pesquisa das músicas 

const campoPesquisa = document.getElementById("campo-pesquisa");
const cardsMusicas = document.querySelectorAll(".card-musica");
const mensagemPesquisa = document.getElementById("mensagem-pesquisa");

campoPesquisa.addEventListener("input", function() {

    const pesquisa = campoPesquisa.value.toLowerCase().trim();

    let encontrados = 0;

    cardsMusicas.forEach(function(card) {

        const texto = card.textContent.toLowerCase();

        if (texto.includes(pesquisa)) {
            card.style.display = "";
            encontrados++;
        } else {
            card.style.display = "none";
        }

    });

    if (encontrados === 0) {
        mensagemPesquisa.textContent = "Nenhuma música encontrada.";
    } else {
        mensagemPesquisa.textContent = "";
    }

});

// Formulário de contato

const formularioContato =
    document.getElementById("formulario-contato");

const statusContato =
    document.getElementById("status-contato");

formularioContato.addEventListener("submit", function(evento) {

    evento.preventDefault();

    statusContato.textContent =
        "Demonstração concluída! Nenhuma mensagem foi enviada.";

    formularioContato.reset();

});