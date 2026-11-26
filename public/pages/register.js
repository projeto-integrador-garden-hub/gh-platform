
const botoesVisualizarSenha = document.querySelectorAll(
    ".btn-view-senha"
);

botoesVisualizarSenha.forEach(botao => {

    botao.addEventListener("click", () => {

        const campoSenha = botao.parentElement.querySelector("input");

        if (campoSenha.type === "password") {

            campoSenha.type = "text";

            botao.classList.add("btn-view-senhas");

        } else {

            campoSenha.type = "password";

            botao.classList.remove("btn-view-senhas");

        }

    });

});

