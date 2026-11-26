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