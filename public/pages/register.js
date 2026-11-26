const senha = document.getElementById("btn-senha")
const confSenha = document.getElementById("btn-conf-senha")
const viewSenha = document.getElementById("botao-view-senha")
const viewconfSenha = document.getElementById("botao-view-conf-senha")

function confirmSenha() {
    if (senha.type == "password") {
        senha.type = "text"
    }else{
        senha.type = "password"
    }

    const btnView = viewSenha.classList.toggle("btn-view-senhas")
}

function confirmSenha2() {
    if (confSenha.type == "password") {
        confSenha.type = "text"
    }else{
        confSenha.type = "password"
    }

    const btnviewconfSenha = viewconfSenha.classList.toggle("btn-view-senhas")
}

const botoesVisualizarSenha = document.querySelectorAll(
    ".btn-view-senha"
);

botoesVisualizarSenha.forEach(botao => {

    botao.addEventListener("click", () => {

        // Localiza o input que pertence ao botão
        const campoSenha = botao.parentElement.querySelector("input");

        // Verifica o tipo atual do campo
        if (campoSenha.type === "password") {

            campoSenha.type = "text";

            botao.setAttribute(
                "aria-label",
                "Esconder senha"
            );

        } else {

            campoSenha.type = "password";

            botao.setAttribute(
                "aria-label",
                "Mostrar senha"
            );

        }

    });

});
