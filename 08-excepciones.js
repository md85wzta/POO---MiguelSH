/* function Division(a,b){
    try {
        if (b === 0){
            throw new Error ("Eso no se puede mi rey, 0 es malo")
        }
    } catch (error) {
        console.error(`Error: ${error.message}`)
    } finally {
        console.log(`terminar y finalizar cualquier proceso`)
    }
    const resultado = a/b;
    console.log(`el resultado es: ${resultado}`)
}

Division(85,12);
Division(85,0);
 */


/* function Usuario(){
    //let usuario = {nombre: "Miguel Wazita"};
    let usuario = null
    console.log(`Accediendo al nombre...`);
    try {
        if (!usuario){
            throw new Error (`Debe cunmplir con un objeto`)
        }
    } catch (error) {
        console.error(`Error: ${error.message}`)
    }
}
Usuario(); */

class Usuario{
    setModificarPassword(newpassword){
        const validarUser=/[?¿#/,.<>|°¬*¨´'=()_-]/
        if (newpassword.lenght<6){
            throw new Error("La contraseña debe tener al menos 8 caracteres")
        }
        if (!validarUser.test(newpassword)){
            throw new Error("La contraseña debe tener al menos 1 simbolo especial")
        }
        this.password = newpassword
    }
    
    constructor(nombre, edad, email, password){
        if(!nombre || nombre.lenght<3){
            throw new validacionError("el nombre debe tener al menos 3 caracteres")
        }
        if (edad < 18){
            throw new validacionError("debes ser mayor de edad")
        } 
        if(!email.includes("@")){
            throw new validacionError("debes ingresar un @ o al menos escribir un email valido");
        }
        if (password.includes<6){
            throw new validacionError("usa mas de 6 caracteres")
        }
        this.nombre = nombre;
        this.edad = edad;
        this.email = email;
        this.password = password;
    }
}

class validacionError extends Error{
    constructor(message){
        super(message);
        this.nombre=validacionError;
        this.codigo=404;
    }
}

try {
    console.log("creando usuario...")
    const user = new Usuario("Miguel Wazita", 18, "wazita@gmail.com", "pepenadores_85")
    user.setModificarPassword("Geometry_85")
    console.log("usuario: ", user)
    console.log("usuario creado")
} catch (error) {
    console.log("no se cumple con los requisitos (ser mayor de edadm, email invalido o contraseña incompleta", error.message)
}


