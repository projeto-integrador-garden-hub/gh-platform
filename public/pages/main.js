document.getElementById("card2").scrollIntoView({
     behavior: "instant",
    block: "nearest",
    inline: "center"
});

const carrossel = document.querySelector(".div-rotacao-cards");

function avancar() {
    carrossel.scrollBy({
        left: 880,
        behavior: "smooth"
    });
}

function voltar() {
    carrossel.scrollBy({
        left: -880,
        behavior: "smooth"
    });
}
