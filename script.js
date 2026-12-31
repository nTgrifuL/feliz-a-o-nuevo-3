
const objetos = document.querySelectorAll(".objeto");
const modal = document.getElementById("modal");
const tituloModal = document.getElementById("titulo-modal");
const mensaje = document.getElementById("mensaje");
const firmaModal = document.getElementById("firma-modal");
const cerrar = document.getElementById("cerrar");

objetos.forEach(objeto => {
    objeto.addEventListener("click", () => {
        tituloModal.textContent = objeto.dataset.titulo;
        mensaje.textContent = objeto.dataset.mensaje;
        firmaModal.textContent = objeto.dataset.firma;

        modal.classList.add("activo");
    });
});

cerrar.addEventListener("click", () => {
    modal.classList.remove("activo");
});

modal.addEventListener("click", evento => {
    if (evento.target === modal) {
        modal.classList.remove("activo");
    }
});

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
        modal.classList.remove("activo");
    }
});