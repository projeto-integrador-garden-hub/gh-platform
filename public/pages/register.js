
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
