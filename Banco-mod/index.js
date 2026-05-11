import {cliente, Cuenta, Ahorro, Corriente} from "../Actividades/08-Banco4.js";


ClientesBancos.map(cliente => {
        let tipo = cliente.Cuenta instanceof Ahorro ? "Ahorro" : "Corriente";
        console.log(`Cliente: ${cliente.Nombre}, Tipo: ${tipo}, Saldo: $${cliente.Cuenta.Saldo}`);
    });