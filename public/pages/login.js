const senha = document.getElementById("btn-senha")
const viewSenha = document.getElementById("viewsenha")

function confirmSenha() {
    const view = senha.classList.toggle("confirm-senha")

    if (senha.type == "password") {
        senha.type = "text"
    }else{
        senha.type = "password"
    }

    const btnView = viewSenha.classList.toggle("btn-view-senha")
}

const botaoVisualizarSenha = document.querySelector(
    ".button-view-senha-login"
);

if (botaoVisualizarSenha) {

    botaoVisualizarSenha.addEventListener("click", () => {

        const campoSenha = document.querySelector(
            ".class-input-senha"
        );

        if (campoSenha.type === "password") {

            campoSenha.type = "text";

            botaoVisualizarSenha.setAttribute(
                "aria-label",
                "Esconder senha"
            );

        } else {

            campoSenha.type = "password";

            botaoVisualizarSenha.setAttribute(
                "aria-label",
                "Mostrar senha"
            );

        }

    });

}
