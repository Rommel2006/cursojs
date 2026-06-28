const tituloClima = document.getElementById("texto-clima");
tituloClima.innerText = "Reporte: Soleado y despejado";

// 2. Modificar la imagen (ID: icono-clima)
const imagenClima = document.getElementById("icono-clima");
imagenClima.setAttribute("src", "soleado.png");
imagenClima.setAttribute("alt", "Día soleado");

// 3. Modificar el enlace (ID: enlace-fuente)
const enlace = document.getElementById("enlace-fuente");
enlace.setAttribute("href", "https://clima.unam.mx");
enlace.innerText = "Ver mapa meteorológico actualizado";