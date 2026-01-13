// Ejercicio 5: Saludo personalizado
// Este ejercicio es ideal para familiarizarse con la manipulación de cadenas de texto y la función prompt(). Escribe un programa que:
//  1. Solicite al usuario que ingrese su nombre.
//  2. Muestre un saludo personalizado usando el nombre ingresado.

const prompt = require('prompt-sync')();

// Solicitar al usuario que ingrese su nombre
let nombre = prompt("Por favor, ingresa tu nombre: ");

// Mostrar un saludo personalizado
console.log("¡Hola, " + nombre + "! ¡Bienvenido/a!");