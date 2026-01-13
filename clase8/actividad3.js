// Ejercicio 3: Suma de dos números ingresados por el usuario
// Este ejercicio te ayudará a practicar la entrada de datos y el uso de operadores aritméticos. Escribe un programa que:
//  1. Pida al usuario que ingrese dos números.
//  2. Sume ambos números.
//  3. Muestre el resultado de la suma.

const prompt = require('prompt-sync')();

// Paso 1: Pedir al usuario que ingrese el primer número
let numero1 = parseFloat(prompt("Por favor, ingresa el primer número: "));

// Paso 1: Pedir al usuario que ingrese el segundo número
let numero2 = parseFloat(prompt("Por favor, ingresa el segundo número: "));

// Paso 2: Sumar ambos números
let suma = numero1 + numero2;

// Paso 3: Mostrar el resultado de la suma
console.log("La suma de " + numero1 + " y " + numero2 + " es: " + suma);