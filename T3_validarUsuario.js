class Usuario {
    #nomuser; // Propiedad privada
    #password;  //se encapsula la contraseña para protegerla
    constructor(nomuser, password) {
        this.#nomuser = nomuser;
        this.#password = password;
    }

    datosUser(){
        console.log(`El nombre de usuario es: ${this.#nomuser}`);
    }

    #validarPassword(contrasena) { // Método privado para validar la contraseña
        return this.#password = contrasena.length >= 4;
    }

    #validarNombre(user) { // Método privado para validar el nombre de usuario
        return this.#nomuser = user.length >= 3;
    }

    login(us, pass){
        if(this.#validarPassword(pass) && this.#validarNombre(us)){
            console.log(`Bienvenido, ${this.#nomuser}!`);
        } else {
            console.log("no cumple con el longitud minima, 4 caracteres");
        }
    }

}

const usuario1 = new Usuario("Miguel", "858585");

usuario1.login("Miguel", "858585")
usuario1.datosUser();