class Estudiante{
    #nombre
    #calificacion
    constructor(nombre, calificacion){
        this.#nombre = nombre;
        this.#calificacion = calificacion;
    }
    //metodo privado para validar la calificacion
    #validarCalificacion(cval){
        if (cval >= 70 && cval <= 100){
        this.#calificacion = cval;
        console.log("Calificación válida.");
        } else {
            console.log("La calificación debe estar entre 70 y 100.");
        }
    }
    //Getter
    get obtenerCal(){
        return this.#calificacion;
    }
    //sobreibiendo el valor de la calificacion utilizando un setter
    set newCalificacion(cal){
        return this.#validarCalificacion(cal);
    }
    mostrarInfo(){
        console.log(`El estudiante ${this.#nombre} tiene una calificación de ${this.#calificacion}.`);
    }
}

const estudiante1 = new Estudiante("Miguel", "60");
estudiante1.newCalificacion = 90; // Actualiza la calificación utilizando el setter
estudiante1.obtenerCal;
estudiante1.mostrarInfo(); // No se puede acceder directamente a la calificación debido al encapsulamiento
