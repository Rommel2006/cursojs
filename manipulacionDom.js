// 1. Usando getElementById 
// Extraemos el título principal del panel
const titulo = document.getElementById("titulo-principal").innerText;
console.log("Título extraído:", titulo);

// 2. Usando getElementsByClassName 
// Extraemos el subtítulo de la primera tarjeta encontrada
const subtitulos = document.getElementsByClassName("subtitulo");
console.log("Primer subtítulo:", subtitulos[0].innerText);

// 3. Usando querySelector
// Extraemos el párrafo que contiene la alerta del sistema usando una regla CSS
const mensajeAlerta = document.querySelector(".alerta.mensaje-sistema").innerText;
console.log("Mensaje de alerta:", mensajeAlerta);