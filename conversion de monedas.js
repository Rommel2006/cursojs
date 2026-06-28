// Funciones flecha para las conversiones, se utlizaron arrows de retorno implícito para simplificar el código
const aDolar = (monto) => monto * 0.057;
const aEuro = (monto) => monto * 0.050;
const aYen = (monto) => monto * 9.20;
const aSol = (monto) => monto * 0.19;
const aCanadiense = (monto) => monto * 0.081;

const iniciarConversor = () => {
    // Captura de datos mediante prompt
    let monto = parseFloat(prompt("Ingresa la cantidad en pesos a convertir:"));
    
    if (isNaN(monto) || monto <= 0) {
        alert("Por favor, ingresa un número válido.");
        return;
    }

    let opcion = parseInt(prompt(
        "Selecciona una moneda:\n1. Dólar\n2. Euro\n3. Yen\n4. Sol\n5. Canadiense"
    ));

    let resultado;

    switch (opcion) {
        case 1:
            resultado = aDolar(monto);
            break;
        case 2:
            resultado = aEuro(monto);
            break;
        case 3:
            resultado = aYen(monto);
            break;
        case 4:
            resultado = aSol(monto);
            break;
        case 5:
            resultado = aCanadiense(monto);
            break;
        default:
            alert("Opción no válida. Por favor recarga e intenta de nuevo.");
            return;
    }

    // Mostrar resultado mediante alert
    alert(`El monto convertido es: ${resultado.toFixed(2)}`);
};

iniciarConversor();