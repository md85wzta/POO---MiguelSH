class ReservasClientesRestaurante{
    static BaseDatos = [];
    constructor(nombreCliente,NumeroPersonas,Fecha,Hora){
        this.nombreCliente = nombreCliente;
        this.NumeroPersonas = NumeroPersonas;
        this.Fecha = Fecha;
        this.Hora = Hora;
    }

    MostrarReservas(){
        console.log(BaseDatos)
    }

}

class Clientes extends ReservasClientesRestaurante{
    constructor(nombreCliente,NumeroPersonas,Fecha,Hora){
        super(nombreCliente,NumeroPersonas,Fecha,Hora)

        let datosCLiente = {
            nombre: this.nombreCliente,
            personas: this.NumeroPersonas,
            fecha: this.Fecha,
            hora: this.Hora
        }

        ReservasClientesRestaurante.BaseDatos.push(datosCLiente)
    }
}

class VIP extends ReservasClientesRestaurante{
    constructor(nombreCliente,NumeroPersonas,Fecha,Hora,Mesa,Postre){
        super(nombreCliente,NumeroPersonas,Fecha,Hora)
        this.Mesa = Mesa;
        this.Postre = Postre;

        let datosCLiente = {
            nombre: this.nombreCliente,
            personas: this.NumeroPersonas,
            fecha: this.Fecha,
            hora: this.Hora,
            mesa: this.Mesa,
            postre: this.Postre
        }
        ReservasClientesRestaurante.BaseDatos.push(datosCLiente)
    }
}
class Eventos extends ReservasClientesRestaurante{
    constructor(Servidor,NumeroPersonas,Fecha,Hora,Duracion){
        super(NumeroPersonas,Fecha,Hora)
        this.Servidor = Servidor;
        this.Duracion = Duracion;

        let datosCLiente = {
            servidor: this.Servidor,
            personas: this.NumeroPersonas,
            fecha: this.Fecha,
            hora: this.Hora,
            duracion: this.Duracion
        }
        ReservasClientesRestaurante.BaseDatos.push(datosCLiente)
    }
}


//clientes millonarios
let vip1 = new VIP("Miguel Wazita", 3, "24/07/2026", "17:00", 5, "QuesoBabas")
//clientes pobres
let cliente1 = new Clientes("Karla", 1, "19/12/2026", "19:00")
//eventos
let evento1 = new Eventos("Guarará", 15, "31/03/2026", "14:00", 2)

ReservasClientesRestaurante.BaseDatos.map(Clientesitos=>{
    if (Clientesitos.mesa){
        return console.log(`
            ====================================
            -------RESERVA VIP------
            el cliente VIP ${Clientesitos.nombre} 
            reservó la mesa ${Clientesitos.mesa} 
            para ${Clientesitos.personas} personas
            para el día ${Clientesitos.fecha}
            a las ${Clientesitos.hora}
            postre de cortesía: ${Clientesitos.postre}
            ====================================`)
    } else if (Clientesitos.servidor) {
        return console.log(`
            ====================================
            ------RESERVA EVENTO------
            servidor ${Clientesitos.servidor} 
            reservó para el día ${Clientesitos.fecha}
            para ${Clientesitos.personas} personas
            a las ${Clientesitos.hora}
            con una duración de ${Clientesitos.duracion} horas
            ====================================`)
    } else {
         return console.log(`
            ====================================
            ------RESERVA NORMAL------
            cliente ${Clientesitos.nombre} 
            reservó para el día ${Clientesitos.fecha}
            para ${Clientesitos.personas} personas
            a las ${Clientesitos.hora}
            ====================================`)
    }
})
