class gentepobre {
    #vivienda
    constructor(nombre, ingresos, vivienda){
        if (!nombre || nombre.length < 3){
            throw new Error("el nombre debe tener al menos 3 caracteres")
        }
        if (!ingresos || ingresos <= 0){
            throw new Error ("los ingresos deben ser un numero mayor a 0")
        }
        if(!vivienda || vivienda.length < 3){
            throw new Error("la vivienda debe tener al menos 3 caracteres")
        }
        this.nombre = nombre;
        this.ingresos = ingresos;
        this.#vivienda = vivienda;
    } 
}

class Errores extends Error {
    constructor(message){
        super(message);
    }
}

try {
    let pobre1 = new gentepobre();
    console.log("registrado")
} catch (error) {
    console.error("Error:", error.message)
} finally {
    console.log("gracias por usar nuestro programa")
}
