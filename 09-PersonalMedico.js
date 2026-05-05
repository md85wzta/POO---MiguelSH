const prompt = require("prompt-sync")({sigint: true});
class PersonalMedico {
  static BaseDatos = [];
  constructor(id,nombre,departamento){
    this.id = id;
    this.nombre = nombre;
    this.departamento = departamento;

    //me di cuenta que esto no funcionaba como quería en la clase padre, así que lo puse en las clases hijas
    /*let personalMedicosDatos = {
      id: this.id,
      nombre: this.nombre,
      departamento: this.departamento,
    }
    PersonalMedico.BaseDatos.push(personalMedicosDatos);
  */}
}

class Doctor extends PersonalMedico{
  constructor(id,nombre,departamento,especialidad){
    super(id,nombre,departamento);
    this.especialidad = especialidad;

    let DatosDoctor = {
      id: this.id,
      nombre: this.nombre,
      departamento: this.departamento,
      especialidad: this.especialidad
    }
    PersonalMedico.BaseDatos.push(DatosDoctor);
  }

  Cirugia(){
    return console.log(`el doctor ${this.nombre} está realizando una cirugía`)
  }

  AltaPaciente(){
    return console.log(`el doctor ${this.nombre} ha dado de alta a un paciente :D`)
  }

  BajaPaciente(){
    return console.log(`el doctor ${this.nombre} ha dado de baja a un paciente :()`)
  }

  Diagnostico(){
    return console.log(`el doctor ${this.nombre} diagnosticó una enfermedad :0`)
  }

  
}

class Enfermero extends PersonalMedico{
  constructor(id,nombre,departamento,turno){
    super(id,nombre,departamento);
    this.turno = turno;

    let DatosEnfermero = {
      id: this.id,
      nombre: this.nombre,
      departamento: this.departamento,
      turno: this.turno
    }
    PersonalMedico.BaseDatos.push(DatosEnfermero);
  }

  CuidarPaciente(){
    return console.log(`el enfermero ${this.nombre} ha comenzado a cuidar de un paciente`)
  }
}

//añadiendo a 2 medicos sin necesidad de usar funcion para agregar al arreglo
let Medico1 = new Doctor("001","Chapatín","Cuidados Intensivos","medico cirujano")
let Medico2 = new Doctor("002","Dr. Simi","Pediatría","medico pediatra")

//enfermeros
let enfermero1 = new Enfermero("100","Rasca y huele","Urgencias","Matutino")
let enfermero2 = new Enfermero("101","Karla","Asistente de Cirugía","Vespertino")

console.log("prueba")

//se reutilizó codigo del ejericio de bancos para poder diferenciar entre doctores y enfermeros, y mostrar su información de manera ordenada, md85wzta
//curiosidad, termine el código en una app para hacer código en js en mi celular y ni tiene autocompletado, mientras estaba en inglés.

function Recorrer(){
PersonalMedico.BaseDatos.map(doctorcitos=>{
    if (doctorcitos.especialidad){
        console.log(`doctor@ ${doctorcitos.nombre} con id ${doctorcitos.id} es especialista en ${doctorcitos.especialidad} en el departamento de ${doctorcitos.departamento}`)
    } else if (doctorcitos.turno){
        console.log(`enfermer@ ${doctorcitos.nombre} con id ${doctorcitos.id} tiene el turno ${doctorcitos.turno} en el departamento de ${doctorcitos.departamento}`)
    }
})}

function agregarPersonalMedicopromptaclase(){
    let id = prompt("ingresa el id del personal médico: ")
    let nombre = prompt("ingresa el nombre del personal médico: ")
    let departamento = prompt("ingresa el departamento del personal médico: ")
    let tipo = prompt("ingresa el tipo de personal médico (doctor o enfermero): ")  
  if (tipo.toLowerCase() === "doctor"){ 
    let especialidad = prompt("ingresa la especialidad del doctor: ")
    let nuevoDoctor = new Doctor(id,nombre,departamento,especialidad)
    console.log(`se ha agregado al doctor ${nombre} con id ${id} al departamento de ${departamento} con especialidad en ${especialidad}`)
  } else if (tipo.toLowerCase() === "enfermero"){
    let turno = prompt("ingresa el turno del enfermero: ")
    let nuevoEnfermero = new Enfermero(id,nombre,departamento,turno)
    console.log(`se ha agregado al enfermero ${nombre} con id ${id} al departamento de ${departamento} con turno ${turno}`)
  } else {
    console.log("tipo de personal médico no válido, por favor ingresa 'doctor' o 'enfermero'")
    agregarPersonalMedicopromptaclase()
  }

  Recorrer();
}

Recorrer();
agregarPersonalMedicopromptaclase();