// Pedir la fecha de nacimiento en el siguiente formato: AAAA-MM-DD
const fechaNacimiento = prompt("Ingresa tu fecha de nacimiento en el siguiente fomato: (AAAA-MM-DD):");

//DATE convierte el texto que se ingreso en un objeto 
const fechaNac = new Date(fechaNacimiento);
const fechaReci = new Date(); 

// Calcular la edad
//Usa la fecha actual  y hace una resta con la fecha de nacimiento ingresada  y 
//tambien hace lo mismo con el mes actual hace la resta con el mes ingresado
let edad = fechaReci.getFullYear() - fechaNac.getFullYear();

const mes = fechaReci.getMonth() - fechaNac.getMonth();

//
if (mes < 0 || (mes === 0 && fechaReci.getDate() < fechaNac.getDate())) {
  edad--;
}
alert(`Tienes ${edad} años`);