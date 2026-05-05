/* lista de materiales: M
- libros                          tienen en comun: titulo, autor, disponible
- revistas D
*/

const prompt = require("prompt-sync")({sigint: true});
class materialS {
    constructor (titulo, autor, disponible,){
        this.titulo = titulo;
        this.autor = autor;
        this.disponible = disponible;

        if(!titulo){
            throw new ErrorLibroNoDisponible("el título es obligatorio")
        }
        if(!autor || autor.length < 3){
            throw new ErrorLibroNoDisponible("el autor es obligatorio y debe tener al menos 3 caracteres")
        }
    }

    mostrarInfo(){
        console.log(`
            ==datos del material==
            Título: ${this.titulo} 
            Autor: ${this.autor}
            Disponible: ${this.disponible}
            =======================`);
    }

    prestar(){
    // el metodo prestar cambia el estado de disponible a false.
        if(this.disponible === false){
            console.log("lo sentimos, este material no está disponible, consulta otro")
        } else {
            this.disponible = false
            console.log(`haz prestado el material "${this.titulo}"`)
             console.log(Biblioteca[opcion - 1])
        }
    }

    // el metodo devolver cambia el estado de disponible a true.
    devolver(){
        if(this.disponible === true){
            console.log("el material ya estaba disponible")
        } else {
            this.disponible = true
            console.log(`haz devuelto el material "${this.titulo}"`)
            console.log(Biblioteca[opcion - 1])
        }
    }
}


class Libro extends materialS {
    constructor(titulo, autor, disponible, NoPaginas){
        super(titulo, autor, disponible);
        this.NoPaginas = NoPaginas;
    }
}
//T
class Revista extends materialS {
    constructor(titulo, autor, disponible, Edicion){
        super(titulo, autor, disponible);
        this.Edicion = Edicion;
    }
}

class ErrorLibroNoDisponible extends Error{
    constructor(message){
        super(message);
        this.nombre=ErrorLibroNoDisponible;
        this.codigo=404;
    }
}

try { //validacion
    console.log("consultando material...")
    const libro5 = new Libro("", "Miguel de Cervantes", true, 500)
    console.log("libro consultado");
} catch (error) {
    console.log("la informacion del material está incompleta", error.message)
}

//libros (estan hechos directamente desde let manual)
let libro1 = new materialS("Há", "James Clear", true, 320)
let libro2 = new Libro("El arte de la guerra", "Sun Tzu", true, 200)
let libro3 = new Libro("El Quijote","Miguel de Cervantes", false, 1000)
let libro4 = new Libro("El Principito","Antoine de Saint-Exupéry", true, 150)

//revistas (estan hechos directamente desde let manual)
let revista1 = new Revista("Vogue","Anna Wintour",true, 10)
let revista2 = new Revista("The New York Times Magazine","NYT",false, 20)
let revista3 = new Revista("National Geographic","NatGeo",true, 15)
let revista4 = new Revista("Discover", "Discover Magazine",false, 12)

Biblioteca = [];
Biblioteca.push(libro1, libro2, libro3, libro4, revista1, revista2, revista3, revista4);

//Pruebas de los métodos con prompts para elegir el material a prestar o devolver, md85wzta
function menu(){
    console.log(`que material deseas prestar o devolver?
        === LIBROS ===
    1. ${libro1.titulo}
    2. ${libro2.titulo}
    3. ${libro3.titulo}
    4. ${libro4.titulo}
        === REVISTAS ===
    5. ${revista1.titulo}
    6. ${revista2.titulo}
    7. ${revista3.titulo}
    8. ${revista4.titulo}`)

    let opcion = prompt("ingresa el número del material que deseas prestar o devolver: ")
    if (opcion >= 1 && opcion <= 8){
        let acción2 = prompt(`quieres prestar o devolver el material "${Biblioteca[opcion - 1].titulo}", 1 para prestar, 2 para devolver: `)
        
        if (acción2 == 1){
            Biblioteca[opcion - 1].mostrarInfo();
            Biblioteca[opcion - 1].prestar();
        } else if (acción2 == 2){
            Biblioteca[opcion - 1].mostrarInfo();
            Biblioteca[opcion - 1].devolver();
        } else {
            console.log("opción no válida, por favor ingresa 1 para prestar o 2 para devolver")
        }
    } else {
        console.log("opción no válida, por favor ingresa un número del 1 al 8")
        menu();
    }
}

/* menu(); */
