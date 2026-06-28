const LIMITE_REINTENTOS = 3;
let saldoCuenta = 100;

// Definimos la variable antes de usarla
const mensajeExito = "Transacción finalizada.";
console.log(mensajeExito);

function procesarTransaccion() {
    let intento = 0;
    
    do {
        console.log("Conectando...");
        intento++;
        
        // Corrección: Validamos el monto antes de operar
        let monto = Number("50") - Number("20"); // Ejemplo funcional
        
        if (Number.isNaN(monto)) {
            console.error("Error: El cálculo del monto resultó en NaN.");
            break;
        }
        
        saldoCuenta += monto;
        
    } while (intento < LIMITE_REINTENTOS);

    // Corrección: Switch con lógica limpia
    if (saldoCuenta > 0) {
        console.log("Rendimiento regular.");
    } else {
        console.log("Cuenta en números rojos.");
    }
}

procesarTransaccion();