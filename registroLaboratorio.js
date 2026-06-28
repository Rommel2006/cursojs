// 1. Declaración del arreglo con los estudiantes
const registroLaboratorio = [
    { nombre: "Ana", horasAcumuladas: 15, tieneSancion: false },
    { nombre: "Luis", horasAcumuladas: 8, tieneSancion: false },
    { nombre: "Marta", horasAcumuladas: 20, tieneSancion: true }
];

// 2. Uso de .forEach() para validar el acceso
registroLaboratorio.forEach((estudiante) => {
    // Validamos: más de 10 horas Y sin sanción
    if (estudiante.horasAcumuladas > 10 && estudiante.tieneSancion === false) {
        console.log("Acceso concedido a: " + estudiante.nombre);
    } else {
        console.log("Acceso denegado para: " + estudiante.nombre);
    }
});