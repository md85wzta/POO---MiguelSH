class SoftwareAutomovil {
    #velocidad
    constructor(nombreConductor, marca, modelo, velocidad) {
        this.nombreConductor = nombreConductor;
        this.marca = marca;
        this.modelo = modelo;
        this.#velocidad = velocidad;
    }

    //metodo privado para validar la velocidad
    #valVel(vel){
        if (vel >=1 && vel <=180){
            return this.#velocidad = vel;
        } else {
            console.log(`esta velocidad no está permitida: (${this.#velocidad=vel} km/h)`);
        }
    }

    //getter
    get obtenerVel(){
        return this.#velocidad;
    }

    //sobreibiendo el valor de la velocidad utilizando un setter
    set newVelocidad(Vel){
        return this.#valVel(Vel);
    }

    mostrarInfo(){
        console.log(`El conductor ${this.nombreConductor} maneja un ${this.marca} ${this.modelo} a una velocidad de ${this.#velocidad} km/h.`)
    }
}

const auto1 = new SoftwareAutomovil("Miguel", "Honda", "Accord", 90);
auto1.mostrarInfo(); // Muestra la información del automóvil
auto1.newVelocidad = 200; // Actualiza la velocidad utilizando el setter
auto1.obtenerVel; // Obtiene la velocidad utilizando el getter
auto1.mostrarInfo(); // No se puede acceder directamente a la velocidad debido al encapsulamiento