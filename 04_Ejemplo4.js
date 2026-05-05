const prompt = require("prompt-sync")({sigint:true});

class CalificacionSIS {
    constructor(nombre, matricula, promed){
        this.nombre = nombre;
        this.matricula = matricula;
        this.promed = promed;
    }

    crearInfoactua(){
        this.nombre = prompt("Ingrese su nombre: ");
        this.matricula = prompt("Ingrese su matricula: ");
        this.promed = prompt("Ingrese su promedio: ");

        if (this.promed < 70){
            console.log(`
            ===Datos del alumno ingresado===
            Alumno: ${this.nombre}
            Matricula: ${this.matricula}
            Promedio: ${this.promed}
            !!~~~~~reprobado~~~~~!!
            `);
        }  else {
            console.log(`
            ===Datos del alumno ingresado===
            Alumno: ${this.nombre}
            Matricula: ${this.matricula}
            Promedio: ${this.promed}
            !!~~~~~aprobado~~~~~!!`);
            
        }

        console.log("¿Desea actualizar su información? (s/n)");
        let respuesta = prompt();
        if (respuesta.toLowerCase() === "s"){
            this.crearInfoactua();
        } else {
            console.log("Información no actualizada.");
        }
    }
    actualizar(){
        this.crearInfoactua();
    }
}

PromedI = this.promed
let Alumno1 = new CalificacionSIS

Alumno1.crearInfoactua();