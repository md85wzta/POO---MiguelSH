class Productos{
    static BaseDatos = []
    constructor(Marca,Precio){
        this.Marca = Marca;
        this.Precio = Precio
    }
    MostrarPrecio(){
        return this.Precio
    }
    Envio(){
        let impuesto = (this.Precio * 0.16) + this.Precio
        return `el precio del producto con envio incluido es de ${impuesto}`
    }
    Descuento(){
        let descuento = this.Precio - (this.Precio * 0.10)
        return `el precio del producto con descuento del 10% es de ${descuento}`
    }
}

class Electronicos extends Productos{
    constructor(Marca,Precio,Garantia){
        super(Marca,Precio)
        this.Garantia = Garantia

        let InfoEle = {marca: this.Marca, precio: this.Precio, garantia: this.Garantia}
        Productos.BaseDatos.push(InfoEle)
    }
    AplicarGar(){
        return `la garantia de ${this.garantia} año(s) se ha aplicó a ${this.Marca}`
    }
}

class Ropa extends Productos{
    constructor(Marca,Precio,Costuracion){
        super(Marca,Precio)
        this.Costuracion = Costuracion;

        let InfoRopa = {marca: this.Marca, precio: this.Precio, costuracion: this.Costuracion}
        Productos.BaseDatos.push(InfoRopa)
    }

    Costura(){
        return `la costura ingresada para la prenda ${this.Marca} se realizará con medida de ${this.Costuracion} `
    }
}

let Electro1 = new Electronicos("Samsung", 5000, 2)
let Ropa1 = new Ropa("Nike", 1500, "M")
let Ropa2 = new Ropa("Gucci", 9999, 5)

Productos.BaseDatos.map((product) => (
    console.log(product))
)

Ropa1.Costura()
Electro1.AplicarGar()
Electro1.Envio()

Ropa1.Envio()