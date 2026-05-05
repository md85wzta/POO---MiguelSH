//i'm gonna do the excersice in english to improve my writing, if you see my works in english, is for that 
function Datos(){
    let informacion = [
        {
            nombre: "Miguel",
            edad: 18,
            CURP: "SAHM070724HTCLDGA9",
        },

        {
            nombre: "Karla",
            edad: 18,
            CURP: "GOAK071219HTCLDGA9"
        },

        {
            nombre: "Dalila",
            edad: 18,
            CURP: "FEGD071030HTCLDGA9"
        }
    ]
    
    informacion.map((info)=>{
        console.log(`ola jeje, me llamo ${info.nombre}, tengo ${info.edad} y mi curp es ${info.CURP}`)
    });

}

Datos();


