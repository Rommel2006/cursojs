// 1. Seleccionamos el botón
const botonArriba = document.querySelector("#btn-arriba");

// 2. Escuchamos el evento de scroll en la ventana
window.addEventListener("scroll", () => {
    // Si el scroll vertical es mayor a 200px, mostramos el botón
    if (window.scrollY > 200) {
        botonArriba.classList.remove("oculto");
    } else {
        // Si no, lo ocultamos
        botonArriba.classList.add("oculto");
    }
});

// 3. (Extra) Hacemos que el botón regrese al inicio al hacer clic
botonArriba.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth" 
    });
});