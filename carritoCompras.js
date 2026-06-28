// Inicialización del arreglo con los artículos
const carritoCompras = [
    { nombre: "Mouse Gamer", precio: 25.50, cantidad: 2 },
    { nombre: "Teclado Mecánico", precio: 45.00, cantidad: 1 },
    { nombre: "Monitor 24p", precio: 120.00, cantidad: 1 }
];

let totalAcumulado = 0;

//Recorrido con ciclo for tradicional
for (let i = 0; i < carritoCompras.length; i++) {
    // Calculamos el subtotal del artículo actual
    let subtotalArticulo = carritoCompras[i].precio * carritoCompras[i].cantidad;
    
    // Sumamos al total acumulado
    totalAcumulado += subtotalArticulo;
    
    // Imprimimos el mensaje del artículo
    console.log("Añadido: " + carritoCompras[i].nombre);
}
console.log("El total a pagar es: " + totalAcumulado);