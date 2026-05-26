class Producto {
    static H_S = {n:"Hamburguesa sencilla",p:15};
    static H_Q = {n:"Hamburguesa Queso",p:18};
    static H_E = {n:"Hamburguesa Especial",p:20};
    static P_F = {n:"Papas",p:8}
    static Ref = {n:"Refresco",p:5};
    static Pos = {n:"Postre",p:6};

static liProd = [this.H_S,this.H_Q,this.H_E,this.P_F,this.Ref,this.Pos];
}

class Pedidos extends Producto {
  static listaPedidos = [];
}

class Errores extends Error{
  constructor(message){
    super(message)
    this.message=message
  }
} 

function Ordenar(){
  let mesita = 6;
  while (mesita > 5 || mesita < 1){
        mesita = prompt("a que mesa ordena?")
        if (mesita > 6 || mesita <1){
          throw new Errores("la mesa " + mesita + " no existe")
        }
      }
  console.log(`
    === SELECCIONA ARTICULO ===
    1.hamburguesa sencilla: $15
    2.hamburguesa c/queso: $18
    3.hamburguesa especial: $20
    4.papas fritas: $8
    5.refresco: $5
    6.Postre: $6
    `);
    let articulo = prompt('elige el articulo: ');
    let cantidad = prompt('cuantas ordenaras?: ');
    console.log(`se agregaron x${cantidad} ${Producto.liProd[articulo-1].n} a su pedido en la mesa ${mesita}`)
    Pedidos.listaPedidos.push(Producto.liProd[articulo-1].n * cantidad)
Pedidos.listaPedidos.push(Producto.liProd[articulo-1].p * cantidad)
console.log(`la cuenta en la mesa ${mesita} es de: $${Producto.liProd[articulo-1].p*cantidad}`)
}


try {
    do {
    console.log(`
    ======== MENU ========
    1.ordenar y cuenta
    2.salir
    ======================
    `)
  let opcion = prompt("selecciona una opción: ")
  switch (opcion) {
    case '1':
      Ordenar()
      break
    default:
      console.log("ingrese una opción válida")
}
} while (opcion !==2);
} catch (error) {
    console.error("algo salió mal: " + error)}