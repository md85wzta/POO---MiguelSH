class persona {
    constructor(nombre,edad,curp){
        this.nombre = nombre
        this.edad = edad
        this.curp = curp
    }

    SaludarPapu(){
        console.log(`hola papu${this.nombre}, veo que tienes ${this.edad} años tu curp es ${this.curp}`)
    }
}

let personita1 = new persona("miguel",18,"SAHM070724HTCLDGA9")
let personita2 = new persona("karla",18,"GOAK071219HTCLDGA9")
let personita3 = new persona("Wazita",19,"SAHW070724HTCLDGA9")

personita1.SaludarPapu();
personita2.SaludarPapu();
personita3.SaludarPapu();

