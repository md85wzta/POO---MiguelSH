class Persona{
    static clientes = [];

    constructor(Nombre, Edad,Ocupacion){
        this.Nombre = Nombre;
        this.Edad = Edad;
        this.Ocupacion = Ocupacion;
        
        let datos = {
            Nombre: this.Nombre,
            Edad: this.Edad,
            Ocupacion: this.Ocupacion
        }
        Persona.clientes.push(datos)
    }

    /* guardarDatos(){
        let datos = {
            Nombre: this.Nombre,
            Edad: this.Edad,
            Ocupacion: this.Ocupacion
        }
        Persona.clientes.push(datos)
    } */

    static buscarCliente(nombreCliente){
        return console.log(this.clientes.find(clin=>clin.Nombre===nombreCliente))
    }

    static obtenerDatos(){
        return Persona.clientes.map(clientecitos=>{
            console.log(`El cliente se llama ${clientecitos.Nombre}, tiene ${clientecitos.Edad} años y se ocupa en ${clientecitos.Ocupacion}`)
        });
    }
}

let cliente1 = new Persona("Miguel", 18.5, "estudihambre")
let cliente2 = new Persona("Wazita", 18, "menso")
let cliente3 = new Persona("Pepe Suárez", 35, "maña")
let cliente4 = new Persona("Gustambo", 99, "FEBA")

/* cliente1.guardarDatos();
cliente2.guardarDatos();
cliente3.guardarDatos();
cliente4.guardarDatos();
 */

Persona.obtenerDatos();
Persona.buscarCliente("Miguel")