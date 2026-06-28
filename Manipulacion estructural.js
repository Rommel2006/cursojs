const personaje = {
    nombre: "Kratos",
    nivel: 50,
    "arma principal": "Hacha de Leviatán",
};

console.log(personaje.nombre); // imprime: Kratos
console.log(personaje["arma principal"]); // imprime: Hacha de leviatán

personaje.clase = "Guerrero";
console.log(personaje.clase); // imprime: Guerrero

delete personaje.nivel;
console.log(personaje.nivel); // imprime: undefined(porque ya no existe la propiedad nivel)
