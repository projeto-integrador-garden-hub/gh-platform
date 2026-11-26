
    const modal = document.getElementById("modal-perfil");

    const abrirModal = document.getElementById("abrir-modal");
    const fecharModal = document.getElementById("fechar-modal");
    const cancelarModal = document.getElementById("cancelar-modal");

    abrirModal.addEventListener("click", (evento) => {
        evento.preventDefault();
        modal.classList.add("ativo");
    });

    fecharModal.addEventListener("click", () => {
        modal.classList.remove("ativo");
    });

    cancelarModal.addEventListener("click", () => {
        modal.classList.remove("ativo");
    });

    modal.addEventListener("click", (evento) => {
        if (evento.target === modal) {
            modal.classList.remove("ativo");
        }
    });
