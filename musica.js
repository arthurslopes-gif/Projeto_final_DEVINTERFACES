console.log("musicas.js carregado");
const botaoTemaMusica = document.getElementById("botao-tema");

// Recuperar o tema salvo

if (localStorage.getItem("tema") !== "escuro") {
    document.body.classList.add("claro");
}

function atualizarTemaMusica() {
    const modoClaro =
        document.body.classList.contains("claro");

    botaoTemaMusica.textContent =
        modoClaro ? "Modo escuro" : "Modo claro";
}

atualizarTemaMusica();

// Alternar o tema

botaoTemaMusica.addEventListener("click", function() {

    document.body.classList.toggle("claro");

    const modoClaro =
        document.body.classList.contains("claro");

    localStorage.setItem(
        "tema", modoClaro ? "claro" : "escuro"
    );

    atualizarTemaMusica();

});