"use strict";

// Pedir la fecha de nacimiento en el siguiente formato: AAAA-MM-DD
var fechaNacimiento = prompt("Ingresa tu fecha de nacimiento en el siguiente fomato: (AAAA-MM-DD):");

//DATE convierte el texto que se ingreso en un objeto 
var fechaNac = new Date(fechaNacimiento);
var fechaReci = new Date();

// Calcular la edad
//Usa la fecha actual  y hace una resta con la fecha de nacimiento ingresada  y 
//tambien hace lo mismo con el mes actual hace la resta con el mes ingresado
var edad = fechaReci.getFullYear() - fechaNac.getFullYear();
var mes = fechaReci.getMonth() - fechaNac.getMonth();

//
if (mes < 0 || mes === 0 && fechaReci.getDate() < fechaNac.getDate()) {
  edad--;
}
alert("Tienes ".concat(edad, " a\xF1os"));