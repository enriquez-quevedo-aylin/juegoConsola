let test = 0 
//fuera de una clase se llama propiedades 

class Persona {
    #nombre; 
    #apellido; 
    #edad; 
    #sexo; 
    constructor(nombre,apellido,edad,sexo){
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
    }

}
let persona1 = new Persona("Aylin","Enriquez","21","Femenino"); 
persona1.mostrar(); 
persona1.apellido = "test"; 
persona1.setNombre("test"); 
persona1.setApellido("Dominguez"); 
persona1.setEdad("22"); 
persona1.getSexo("Mujer"); 
