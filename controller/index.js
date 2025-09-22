"use strict";

// let miVariable1 = 0;
// miVariable1 = "2";
// const datos = 100;
// // console.log(datos);

// const mostrarAlerta = () => {
//     alert("funcion moderna");
// }
// const mostrarConsola = function(){
//     alert("consola");
// }

// // mostrarAlerta();
// // mostrarConsola();
// /*const saludar = () => console.log("Hola")*/;
// /*const saludar = nombre => console.log("Hola", nombre)*/;
// // const saludar = nombre => {
// //     const edad = (datoEdad) =>{
// //         return datoEdad;
// //     }
// //     console.log("Hola", nombre,edad(100));
// // }
// // saludar("Edwin");

// const saludar = (nombre = "anonimo"/*,edad = "sin edad"*/) => "HOLA " + nombre.toLocaleUpperCase();
//     // console.log("Hola",nombre,edad);
// console.log(saludar("Edwin"));

// let arreglo = ["Nike","Adidas","Under","kong"];

// const [m1,m2,m3,m4,m5] = arreglo;
// console.log(arreglo[2]);
// console.log(m4);

// let arreglo2 = arreglo.map((marca,index)=>{
//     // console.log(index + ") La marca es: " + marca.toUpperCase())
//     return marca.toUpperCase();
// });

// let arreglo3 = arreglo.map((marca,index)=> marca.toLowerCase());

// console.log(arreglo);
// console.log(arreglo2);
// console.log(arreglo3);

// const objeto = { 
//     "nombre":"Edwin",
//     "semestre":7,
//     "carrera":"sistemas",
//     "horas":[1,2,3,4] 
// };

// // let { nombre, semestre, carrera, horas} = objeto;
// let [h1, h2, h3, h4] = horas;
// // console.log(carrera);
// // console.log(h2);

var datos_generales = [{
  "nombre": "Edwin",
  "semestre": 7,
  "carrera": "sistemas",
  "horas": [1, 2, 3, 4]
}, {
  "nombre": "Cesar",
  "semestre": 7,
  "carrera": "turismo",
  "horas": [1, 2, 3]
}, {
  "nombre": "Padilla",
  "semestre": 7,
  "carrera": "industrial",
  "horas": [1, 2]
}];

// const [primer] = datos_generales;
// let { nombre1, semestre1, carrera1, horas1} = datos_generales;
// let [ho1,ho2,ho3,ho4] = horas1;

// console.log(nombre1);
// console.log(semestre1);
// console.log(carrera1);
// console.log(ho1);

var mostrardatos = function mostrardatos() {
  datos_generales.map(function (_ref) {
    var nombre = _ref.nombre,
      semestre = _ref.semestre,
      carrera = _ref.carrera,
      horas = _ref.horas;
    console.log("\n        Nombre, ".concat(nombre, "\n        Semestre, ").concat(semestre, "\n        Carrera, ").concat(carrera, "\n        Horas, ").concat(horas.map(function (hora) {
      return "h:".concat(hora);
    }), "\n\n    "));
    // console.log("nombre: ",nombre);
    // console.log("semestre: ",semestre);
    // console.log("carrera: ", carrera);
    // console.log("hora: ");
    // horas.map(hora => console.log(hora)) 
  });
};
// // console.log(datos);
// let { nombre, semestre, carrera, horas} = datos;

var btn = document.getElementById("btnAgregar");
btn.addEventListener("click", function () {
  console.log("vhv");
  var data = {};
  var arreglo = document.getElementById("hora").value;
  data["nombre"] = document.getElementById("nombre").value;
  data["semestre"] = document.getElementById("semestre").value;
  data["carrera"] = document.getElementById("carrera").value;
  data["horas"] = arreglo.split(",");
  datos_generales.push(data);
  mostrardatos();
});

// let arreglo1 = [1,2,3,4];
// let arreglo2 = [5,6,7,8];
// let arreglo3 = [];

// console.log(arreglo1);
// console.log(arreglo2);
// arreglo3 = [...arreglo1,...arreglo2];
// console.log(arreglo3);
// let arreglo = [1,2,3,4];
// console.log("original",arreglo);
// let arreglo2 = arreglo;
// console.log("arreglo original",arreglo)
// console.log("arreglo copia", arreglo2);
// arreglo2.push(5) 
// arreglo2.push(6)
// console.log("arreglo original",arreglo)
// console.log("arreglo copia", arreglo2); 

var function_miltiple_arg = function function_miltiple_arg() {
  for (var _len = arguments.length, dato = new Array(_len), _key = 0; _key < _len; _key++) {
    dato[_key] = arguments[_key];
  }
  var dt1 = dato[0],
    dt2 = dato[1],
    dt3 = dato[2];
  console.log(dt1);
  console.log(dt2);
  console.log(dt3);
  console.log(dato.map(function (dt) {
    return dt;
  }));
};
function_miltiple_arg.apply(void 0, ["diego", "sis", 10, 4]);

//3 puntos ... es desepaquetar