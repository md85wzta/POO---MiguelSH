class Animal{
    constructor(nombre, raza){
        this.nombre = nombre;
        this.raza = raza;
    }

    describir(){
        console.log(`Soy ${this.nombre}, un(a) ${this.raza}`)
    }
}

class Gato extends Animal{
    constructor(nombre, raza){
    super(nombre, raza)
    }
    
    maullar(){
       console.log("¡miau!");
    }
}

let Gato1 = new Gato("Wazita II", "gato")
Gato1.describir();
Gato1.maullar();