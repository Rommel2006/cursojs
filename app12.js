// 1. Nuestros datos (el arreglo de alumnos)
const estudiantes = [
    { nombre: "Ana Marie", acceso: true },
    { nombre: "Luis Pérez", acceso: false },
    { nombre: "María López", acceso: true }
];

// 2. Seleccionamos el contenedor donde irán las tarjetas
const contenedor = document.getElementById("contenedor-tarjetas");

// 3. Usamos forEach para recorrer el arreglo
estudiantes.forEach(estudiante => {
    // Creamos el elemento div para la tarjeta
    const tarjeta = document.createElement("div");
    
    // Asignamos la clase base 'tarjeta'
    tarjeta.classList.add("tarjeta");
    
    // Evaluamos el acceso y asignamos la clase correspondiente
    if (estudiante.acceso) {
        tarjeta.classList.add("activo");
        tarjeta.innerHTML = `<strong>${estudiante.nombre}</strong> - Acceso Concedido`;
    } else {
        tarjeta.classList.add("inactivo");
        tarjeta.innerHTML = `<strong>${estudiante.nombre}</strong> - Acceso Denegado`;
    }
    
    // Finalmente, insertamos la nueva tarjeta en el contenedor
    contenedor.appendChild(tarjeta);
});