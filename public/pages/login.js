const senha = document.getElementById("btn-senha");
const viewSenha = document.getElementById("viewsenha");

function confirmSenha() {

    if (senha.type === "password") {

        senha.type = "text";

        viewSenha.classList.add("btn-view-senha");

    } else {

        senha.type = "password";

        viewSenha.classList.remove("btn-view-senha");

    }

}

viewSenha.addEventListener("click", confirmSenha);

