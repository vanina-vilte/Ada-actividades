// Ejercicio 2: Verificar si un número es positivo, negativo o cero
// En este ejercicio, practicarás el uso de condicionales (if, else). Escribe un programa en JavaScript que:
//  1. Pida al usuario que ingrese un número.
//  2. Verifique si el número es positivo, negativo o igual a cero.
//  3. Muestre un mensaje indicando cuál es el caso.

const prompt = require('prompt-sync')();

// Paso 1: Pedir al usuario que ingrese un número
let numero = parseFloat(prompt("Por favor, ingresa un número: "));

// Paso 2
if (numero > 0) {
    // Paso 3: Mostrar mensaje si el número es positivo
    console.log("El número es positivo.");
} else if (numero < 0) {
    // Paso 3: Mostrar mensaje si el número es negativo
    console.log("El número es negativo.");
} else {
    // Paso 3: Mostrar mensaje si el número es cero
    console.log("El número es cero.");
}