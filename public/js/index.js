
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

let datos_generales = [
    {
        "nombre":"Edwin",
        "semestre":7,
        "carrera":"sistemas",
        "horas":[1,2,3,4] 
    },
    {
        "nombre":"Cesar",
        "semestre":7,
        "carrera":"turismo",
        "horas":[1,2,3] 
    },
    {
        "nombre":"Padilla",
        "semestre":7,
        "carrera":"industrial",
        "horas":[1,2] 
    },
];

// const [primer] = datos_generales;
// let { nombre1, semestre1, carrera1, horas1} = datos_generales;
// let [ho1,ho2,ho3,ho4] = horas1;

// console.log(nombre1);
// console.log(semestre1);
// console.log(carrera1);
// console.log(ho1);

const mostrardatos = () => {
    datos_generales.map(({nombre,semestre,carrera,horas}) =>{
    console.log(`
        Nombre, ${nombre}
        Semestre, ${semestre}
        Carrera, ${carrera}
        Horas, ${horas.map(hora => `h:${hora}`)}

    `);
    // console.log("nombre: ",nombre);
    // console.log("semestre: ",semestre);
    // console.log("carrera: ", carrera);
    // console.log("hora: ");
    // horas.map(hora => console.log(hora)) 
});
}
    // // console.log(datos);
    // let { nombre, semestre, carrera, horas} = datos;

let btn = document.getElementById("btnAgregar");
btn.addEventListener("click",()=>{
    console.log("vhv")
    const data ={}
    let arreglo = document.getElementById("hora").value;
    data["nombre"] = document.getElementById("nombre").value;
    data["semestre"] = document.getElementById("semestre").value;
    data["carrera"] = document.getElementById("carrera").value;
    data["horas"] = arreglo.split(",");
    datos_generales.push(data);
    mostrardatos()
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

const function_miltiple_arg = (...dato) =>{
    let [dt1, dt2, dt3] = dato
    console.log(dt1);
    console.log(dt2);
    console.log(dt3);
    console.log(dato.map(dt => dt));  
}

function_miltiple_arg(...["diego","sis",10,4]);


//3 puntos ... es desepaquetar 
