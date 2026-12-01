const controleFonte = document.getElementById("aumentar-fonte");

// Recupera a preferência salva
if (localStorage.getItem("fonte-grande") === "sim") {
    document.documentElement.classList.add("fonte-grande");
}

function atualizarControleFonte() {
    const fonteGrande =
        document.documentElement.classList.contains("fonte-grande");

    controleFonte.textContent = fonteGrande ? "A-" : "A+";

    controleFonte.setAttribute("aria-pressed", String(fonteGrande));
}

if (controleFonte) {

    atualizarControleFonte();

    controleFonte.addEventListener("click", function() {

        document.documentElement.classList.toggle("fonte-grande");

        const fonteGrande =
            document.documentElement.classList.contains("fonte-grande");

        localStorage.setItem("fonte-grande", fonteGrande ? "sim" : "nao");

        atualizarControleFonte();

    });
}