export class Personas {
    #nombre;
    #sexo;
    #edad;
    #rfc;
    constructor(nombre, sexo, edad, rfc){
        this.nombre = nombre;
        this.sexo = sexo;
        this.edad = edad;
        this.rfc = rfc; 

        if(!nombre){
            throw new Errores("Ingrese el nombre de la persona")
        }
        if(!sexo){
            throw new Erores("Ingrese el sexo de la persona")
        }
        if(!edad){
            throw new Erores("Ingrese la edad de la persona")
        }
        if(!rfc){
            throw new Erores("Ingrese el RFC de la persona")
        } else if (rfc.length < 12 || rfc.length > 13){
            throw new Erores("El RFC debe contener 12 o 13 caracteres")
        }
    }

    //setters y getters
    get NombreGet(){
        return this.nombre
    }
    set NombreSet(nuevoNombre){
        this.nombre = nuevoNombre;
    }

    get EdadGet(){
        return this.edad
    }
    set EdadSet(nuevaEdad){
        this.edad = nuevaEdad;
    }

    get SexoGet(){
        return this.sexo
    }
    set SexoSet(nuevoSexo){
        this.sexo = nuevoSexo;
    }

    get RfcGet(){
        return this.rfc
    }
    set RfcSet(nuevoRfc){
        this.rfc = nuevoRfc;
    }
}


export class Empleado extends Personas {
    static BdatosEmpleados = []
    #SueldoBase;
    #PagoHExtra;
    #HorasExtraMes;
    constructor(nombre, sexo, edad, rfc, SueldoBase, PagoHExtra, HorasExtraMes){
        super(nombre, sexo, edad, rfc);
        this.#SueldoBase = SueldoBase;
        this.#PagoHExtra = PagoHExtra;
        this.#HorasExtraMes = HorasExtraMes;

        let DatosDeEmpleado = {
            Nombre_: this.nombre,
            Sexo_: this.sexo,
            Edad_: this.edad,
            RFC_: this.rfc,
            Sueldo_Base_: this.SueldoBase,
            Pago_Hora_Extra_: this.PagoHExtra,
            Horas_Extra_Mes_: this.HorasExtraMes
        }
        Empleado.BdatosEmpleados.push(DatosDeEmpleado)

        if (!SueldoBase){
            throw new Erores("Ingrese el sueldo base")
        }
        if (!PagoHExtra){
            throw new Erores("Ingrese el pago por hora extra")
        }
        if (!HorasExtraMes){
            throw new Erores("Ingrese las horas extra trabajadas en el mes")
        }
    }
    
    //metodos para los empleados

    Mostrar(){ 
        console.log(`
            Informacion Básica del Empleado
            Nombre: ${this.nombre}
            Sexo: ${this.sexo}, 
            Edad: ${this.edad}, 
            RFC: ${this.rfc}`) 
    }   

    MostrarAll(){
        console.log(`
            INFORMACION COMPLETA DEL EMPLEADO
            Nombre: ${this.nombre},|  Sueldo Base: ${this.#SueldoBase},
            Sexo: ${this.sexo},  |  Pago por Hora Extra: ${this.#PagoHExtra},    
            Edad: ${this.edad}, |  Horas Extra Mes: ${this.#HorasExtraMes}
            RFC: ${this.rfc}  | `) 
    }

    ComplementoSueldoExtra(){
        let ComplementoSueldo = this.#PagoHExtra * this.#HorasExtraMes
        return ComplementoSueldo 
    }


    
    //metidos privados
    //obtener y/o modificar sueldo base
    get SueldoBaseGet(){
        return this.#SueldoBase
    }
    set SueldoBaseSet(nuevoSueldoBase){
        this.#SueldoBase = nuevoSueldoBase;
    }

    //obtener y/o modificar pago por hora extra
    get PagoHExtraGet(){
        return this.#PagoHExtra
    }
    set PagoHExtraSet(nuevoPagoHExtra){
        this.#PagoHExtra = nuevoPagoHExtra;
    }

    //obtener y/o modificar horas extra al mes
    get HorasExtraMesGet(){
        return this.#HorasExtraMes
    }
    set HorasExtraMesSet(nuevoHorasExtraMes){
        this.#HorasExtraMes = nuevoHorasExtraMes;
    }
}
export class Erores extends Error {
    constructor(message){
        super(message);
    }
}


try {
    let Emmpleado0  = new Empleado("miguel wazita", "Hombre", 18, "123467890123", 9000, 500,33)

    let empleado1 = new Empleado("Pepe Suarez", "No binario", 32, "1234567890321", 25000, 1000, 12)

    let empleado3 = new Empleado("Maria Lopez", "Mujer", 28, "123456789012",7000 , 700, 20)
      
    //modificando datos de empleado 0
    Emmpleado0.EdadGet;
    Emmpleado0.EdadSet = 90
   
    Emmpleado0.NombreGet;
    Emmpleado0.NombreSet = "Miguel Wazita Wazin"
    
    Emmpleado0.SueldoBaseGet;
    Emmpleado0.SueldoBaseSet = 10000

    //modificando datos de empleado 1
    empleado1.NombreGet;
    empleado1.NombreSet = "Gustavo Lopez"
    empleado1.SexoGet;
    empleado1.SexoSet = "Hombre"
    
    Emmpleado0.Mostrar()
    Emmpleado0.MostrarAll()
    empleado1.MostrarAll()
} catch(error){
    if(error instanceof Erores){
        console.error("Error controlado:", error.message)
    } else {
        console.error("Error, algo va mal:", error.message) //error de sistema
    }
}
