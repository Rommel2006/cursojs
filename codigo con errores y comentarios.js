const LIMITE_REINTENTOS = 3;
let saldoCuenta = 100;
function procesarTransaccion() {
    let intento = 0;
    
    do {
        console.log("Conectando...");
        intento++;
        
        let montoInvalido = "50" - "veinte"; 
        saldoCuenta = saldoCuenta + montoInvalido; 
        if (saldoCuenta === NaN) {
            console.log("Error crítico en el saldo.");
            break;
        }
    } while (intento < LIMITE_REINTENTOS);
    switch (true) {
        case (saldoCuenta > 0):
            console.log("Rendimiento regular.");
        case (saldoCuenta <= 0):
            console.log("Cuenta en números rojos.");
            break;
    }
}
console.log(mensajeExito);
var mensajeExito = "Transacción finalizada.";
procesarTransaccion();

/*  que se va a imprimir en la consola? analizando el codigo lo mas probable que se imprima sera undefined 
debido al hoisting de mensajeExito, conectando ...  se imprime una vez por el ciclo do-while 

2 identificacion de errores: 
en la comparacion de NaN la condicion es incorrecta debido a que NaN no es igual a nada, incluido a sí mismo.
Falla en el switch: La lógica del switch(true) permite que, si el primer case se cumple, el código "caiga" 
(fall-through) hacia el segundo si no se coloca un break correctamente, ejecutando sentencias no deseadas.

Ciclo infinito / Incoherente: El break dentro del do-while nunca se alcanza porque la condición de error está mal planteada, 
lo que obliga al código a realizar las 3 iteraciones del LIMITE_REINTENTOS aunque el cálculo haya fallado desde el inicio

3. Comportamientos de la memoria (Hoisting)
Declaración con var: JavaScript eleva la declaración de mensajeExito al tope de su ámbito (scope). 
Sin embargo, la asignación del valor "Transacción finalizada." permanece en su línea original. 
Por eso, al intentar imprimirla antes de la asignación, la variable existe en memoria pero tiene un valor undefined.

4. Efectos de coerción de tipos
Operación aritmética inválida: En la línea let montoInvalido = "50" - "veinte";, JavaScript intenta realizar una coerción implícita. 
Convierte "50" a número (50), pero al intentar convertir "veinte" a número, resulta en NaN.

Contaminación de datos: Al realizar saldoCuenta + montoInvalido 
(donde saldoCuenta es 100 y el monto es NaN), el resultado de toda la variable saldoCuenta se vuelve NaN.*/