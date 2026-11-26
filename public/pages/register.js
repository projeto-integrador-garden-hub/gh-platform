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