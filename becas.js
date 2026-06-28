
let nombreEstudiante = "Juan Perez";
let promedio = 9.0;
const PROMEDIO_MINIMO = 8.5;

let estadoBeca = promedio >= PROMEDIO_MINIMO ? "Felicidades, has obtenido la beca." : "Lo siento, tu solicitud de beca ha sido rechazada.";

console.log(`Información del estudiante: ${nombreEstudiante}`);
console.log(`Promedio: ${promedio}`);
console.log(estadoBeca);