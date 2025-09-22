"use strict";

// Arreglo principal
var datos_generales = [];

// Referencias a elementos
var nombreInput = document.getElementById("nombre");
var semestreInput = document.getElementById("semestre");
var carreraInput = document.getElementById("carrera");
var horaInput = document.getElementById("hora");
var tablaBody = document.getElementById("tablaBody");
var btnAgregar = document.getElementById("btnAgregar");

// Evento click en botón
btnAgregar.addEventListener("click", function () {
  var nombre = nombreInput.value.trim();
  var semestre = parseInt(semestreInput.value);
  var carrera = carreraInput.value.trim();
  var hora = parseInt(horaInput.value);
  if (nombre && semestre && carrera && hora) {
    // Verificar si la persona ya existe
    var persona = datos_generales.find(function (p) {
      return p.nombre.toLowerCase() === nombre.toLowerCase();
    });
    if (persona) {
      persona.horas.push(hora);
    } else {
      datos_generales.push({
        nombre: nombre,
        semestre: semestre,
        carrera: carrera,
        horas: [hora]
      });
    }

    // Mostrar datos en tabla
    renderTabla();

    // Limpiar inputs
    nombreInput.value = "";
    semestreInput.value = "";
    carreraInput.value = "";
    horaInput.value = "";
  } else {
    alert("⚠️ Por favor llena todos los campos.");
  }
});

// Función para renderizar la tabla
function renderTabla() {
  tablaBody.innerHTML = "";
  datos_generales.forEach(function (_ref) {
    var nombre = _ref.nombre,
      semestre = _ref.semestre,
      carrera = _ref.carrera,
      horas = _ref.horas;
    var row = "\n          <tr>\n            <td>".concat(nombre, "</td>\n            <td>").concat(semestre, "</td>\n            <td>").concat(carrera, "</td>\n            <td>").concat(horas.join(", "), "</td>\n          </tr>\n        ");
    tablaBody.innerHTML += row;
  });
}