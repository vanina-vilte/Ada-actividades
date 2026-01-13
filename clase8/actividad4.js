// Ejercicio 4: Determinar si un número es par o impar
// En este ejercicio, aprenderás a utilizar operadores aritméticos y condicionales. Debes escribir un programa que:
//  1. Solicite al usuario que ingrese un número entero.
//  2. Determine si el número es par o impar.
//  3. Muestre un mensaje indicando si el número es par o impar.

const prompt = require('prompt-sync')();

// Paso 1: Solicitar al usuario que ingrese un número entero
let numero = parseInt(prompt("Por favor, ingresa un número entero: "));

// Paso 2: Determinar si el número es par o impar
if (numero % 2 === 0) {
    // Paso 3: Mostrar mensaje indicando que el número es par
    console.log("El número " + numero + " es par.");
} else {
    // Paso 3: Mostrar mensaje indicando que el número es impar
    console.log("El número " + numero + " es impar.");
}