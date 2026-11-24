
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
