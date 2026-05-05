//Miguel E. Salazar Hidalgo y Ademir Flores Hernández
const prompt = require("prompt-sync")({sigint:true});
let ClientesBancos = [];

class cliente{
    constructor(Nombre, Id, Cuenta){
        this.Nombre = Nombre;
        this.Id = Id;
        this.Cuenta = Cuenta;
    }

    mostrarinfo(){
        console.log(`
        ==datos del cliente==
        Nombre: ${this.Nombre}
        ID: ${this.Id}
        Tipo de cuenta: ${this.Cuenta instanceof Ahorro ? "Ahorro" : "Corriente"}
        No. de Cuenta: ${this.Cuenta.NumeroCuenta}
        Saldo: ${this.Cuenta.Saldo}
        =====================
        `)
    }
}

function NuCuAle(){
    let NoCuenta = Math.floor(Math.random() * 100000);
    return String(NoCuenta).padStart(6, `0`)
}

function IDAle(){
    let IDaleat = Math.floor(Math.random() * 1000);
    return String(IDaleat).padStart(4, `0`)
}

class Cuenta {
    constructor(NumeroCuenta, Saldo){
        this.NumeroCuenta = NumeroCuenta;
        this.Saldo = Saldo;
    }

    Depositar(cantidad){
        this.Saldo += cantidad;
        console.log(`haz depositado ${cantidad} pesos, tu nuevo saldo es ${this.Saldo} pesos`)
    }

    Retirar(cantidad){
        if (cantidad > this.Saldo){
            this.Saldo -= cantidad;
            console.log(`retiraste $${cantidad}, tu estado de cuenta es $${this.Saldo}`)
        }
    }

    consultarSaldo(){
        console.log(`tu saldo actual es ${this.Saldo} pesos, ¿deseas realizar un retiro o un deposito?`)
    }
}

class Ahorro extends Cuenta {
    constructor(NumeroCuenta, Saldo){
        super(NumeroCuenta, Saldo);
    }

    aplicarInteres(){
        let intereses = this.Saldo * 0.6
        this.Saldo+= intereses;
        console.log(`se han aplicado los intereses, tu nuevo saldo es ${this.Saldo} pesos`)
    }
    consultarSaldo(){
        console.log(`tu saldo actual es ${this.Saldo} pesos, ¿deseas realizar un retiro o un deposito?`)
    }
}

class Corriente extends Cuenta {
    constructor(NumeroCuenta, Saldo, LimSobregiro){
        super(NumeroCuenta, Saldo);
        this.LimSobregiro = LimSobregiro;
    }

    retiro(cantidad){
        if (cantidad > this.Saldo + this.LimSobregiro){
            console.log(`lo sentimos, no puedes retirar esa cantidad, tu saldo es ${this.Saldo} pesos y tu limite de sobregiro es ${this.LimSobregiro} pesos`)
        } else {
            this.Saldo -= cantidad;
            console.log(`haz retirado ${cantidad} pesos, tu nuevo saldo es ${this.Saldo} pesos y tu limite de sobregiro es ${this.LimSobregiro} pesos`)
        }
    }
    consultarSaldo(){
        console.log(`tu saldo actual es ${this.Saldo} pesos, ¿deseas realizar un retiro o un deposito?`)
    }
}

function agregarCliente(){
    let nuevoCliente = prompt("ingresa el nombre del cliente: ")
    let opcionCuenta = prompt("ingresa el tipo de cuenta que deseas abrir (1. Ahorro, 2. Corriente): ")
    let saldoInicial = parseFloat(prompt("ingresa el saldo inicial para la cuenta: "))

    // solamente se crea el nombre y el tipo, el codigo genera id y numeros aleatorios para clientes y cuentas
    let numeroCuenta = NuCuAle(); //no de cuenta aleatorio
    let idCliente = IDAle(); //id aleatorio para el cliente
    let nuevaCuenta;
    if (opcionCuenta == 1){
        nuevaCuenta = new Ahorro(numeroCuenta, saldoInicial, 0.02)
    } else if (opcionCuenta == 2){
        nuevaCuenta = new Corriente(numeroCuenta, saldoInicial, 500)
    } else { 
        console.log("opcion invalida, tendrás una cuenta de ahorro por defecto")
        nuevaCuenta = new Ahorro(numeroCuenta, saldoInicial, 0.02)
    }
    let ClienteX = new cliente(nuevoCliente, idCliente, nuevaCuenta);
    ClientesBancos.push(ClienteX);
}

agregarCliente();
agregarCliente();


//pruebas simuladas desde el código
ClientesBancos.map(cliente => {
        let tipo = cliente.Cuenta instanceof Ahorro ? "Ahorro" : "Corriente";
        console.log(`Cliente: ${cliente.Nombre}, Tipo: ${tipo}, Saldo: $${cliente.Cuenta.Saldo}`);
    });

console.log(`${ClientesBancos[0].Nombre} deposita 500 pesos a su cuenta de ${ClientesBancos[0].Cuenta instanceof Ahorro ? "Ahorro" : "Corriente"}`)
ClientesBancos[0].Cuenta.Depositar(500);
console.log(`${ClientesBancos[0].Nombre} ahora tiene un saldo de $${ClientesBancos[0].Cuenta.Saldo}`)

console.log(`${ClientesBancos[1].Nombre} retira 900 pesos de su cuenta de ${ClientesBancos[1].Cuenta instanceof Ahorro ? "Ahorro" : "Corriente"}`)
ClientesBancos[1].Cuenta.Retirar(900);
console.log(`${ClientesBancos[1].Nombre} ahora tiene un saldo de $${ClientesBancos[1].Cuenta.Saldo} y un limite de sobregiro de $${ClientesBancos[1].Cuenta instanceof Corriente ? ClientesBancos[1].Cuenta.LimSobregiro : "N/A"}`)

ClientesBancos.map(cliente => {
        let tipo = cliente.Cuenta instanceof Ahorro ? "Ahorro" : "Corriente";
        console.log(`Cliente: ${cliente.Nombre}, Tipo: ${tipo}, Saldo: $${cliente.Cuenta.Saldo}`);
    });