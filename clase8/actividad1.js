// Ejercicio 1: Calculá el doble de un número
// En este ejercicio, practicarás el uso de variables y operadores aritméticos. Debes escribir un programa en JavaScript que:
//  1. Solicite al usuario que ingrese un número cualquiera.
//  2. Calcule el doble de ese número.
//  3. Muestre el resultado en la consola.

const prompt = require('prompt-sync')();

// Solicitar al usuario que ingrese un número
let numero = parseFloat(prompt("Por favor, ingresa un número: "));

// Calcular el doble del número
let doble = numero * 2;

// Mostrar el resultado en la consola
console.log("El doble de " + numero + " es " + doble);