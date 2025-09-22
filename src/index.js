import 'bootstrap/dist/css/bootstrap.min.css'; 
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Main from "./Main.js";
import { mostrar_alerta, mostrar_consola } from "./metodos.js";
/* 
let test = 0 
//fuera de una clase se llama propiedades 

class Persona extends Main {
    #nombre; 
    #apellido; 
    #edad; 
    #sexo; 
    constructor(nombre,apellido,edad,sexo){
        super(); // facilita la sobre carga de metodos , 
        //this apuntan a la clase en general 
        this.#nombre = nombre ; 
        this.#apellido = apellido ; 
        this.#edad = edad ; 
        this.#sexo = sexo ; 

    }
    setNombre(nombre){
        this.#nombre = nombre; 
    }
    getNombre(){
        return this.#nombre; 
    }


     setApellido(apellido){
        this.#apellido = apellido; 
    }
    getApellido(){
        return this.#apellido; 
    }


 setEdad(edad){
        this.#edad = edad ; 
    }
    getEdad(){
        return this.#edad; 
    }


 setSexo(sexo){
        this.#sexo = sexo; 
    }
    getSexo(){
        return this.#sexo; 
    }


    #saludar(){
        console.log("Hola"); 
    }
    mostrar(){
        console.log(`Nombre:${this.#nombre},
                    Apellido${this.#apellido},
                    Edad${this.#edad},
                    Sexo:${this.#sexo}
            `);
        this.#saludar(); 
        this.getNombre();
    }

}
let persona1 = new Persona("Aylin","Enriquez","21","Femenino"); 
persona1.mostrar(); 
persona1.apellido = "test"; 
persona1.setNombre("test"); 
persona1.setApellido("Dominguez"); 
persona1.setEdad("22"); 
persona1.setSexo("Mujer"); 
persona1.mostrar_info(); 
/*let objeto = new Main ();
objeto.mostrar_info();  
*/
/*
mostrar_alerta(); 
mostrar_consola(); 
*/
//tarea 
//pensar en un jeugo para la terinal 

// Juego de Batalla en Consola

// Jugadores
let jugador1 = {
    nombre: "Jugador 1",
    vida: 1000
};

let jugador2 = {
    nombre: "Jugador 2",
    vida: 1000
};

// Función para atacar
function atacar(atacante, oponente) {
    let daño = Math.floor(Math.random() * 200) + 50; // daño entre 50 y 250
    oponente.vida -= daño;
    if (oponente.vida < 0) oponente.vida = 0;

    console.log(`${atacante.nombre} ataca y causa ${daño} de daño.`);
    console.log(`${oponente.nombre} ahora tiene ${oponente.vida} de vida.\n`);
}

// Bucle del juego
function iniciarBatalla() {
    console.log("🔥 ¡Comienza la batalla! 🔥\n");

    let turno = 1;
    while (jugador1.vida > 0 && jugador2.vida > 0) {
        console.log(`--- Turno ${turno} ---`);

        if (turno % 2 !== 0) {
            atacar(jugador1, jugador2);
        } else {
            atacar(jugador2, jugador1);
        }

        turno++;
    }

    if (jugador1.vida <= 0 && jugador2.vida <= 0) {
        console.log("😱 ¡Empate! Ambos jugadores cayeron.");
    } else if (jugador1.vida <= 0) {
        console.log(`🏆 ${jugador2.nombre} gana la batalla.`);
    } else {
        console.log(`🏆 ${jugador1.nombre} gana la batalla.`);
    }
}

// Ejecutar juego
iniciarBatalla();

