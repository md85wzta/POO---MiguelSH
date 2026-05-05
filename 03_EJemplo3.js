/*asterisco jeje calcular el area y perimero de un rectangulo utilizando las clases de js*/
let area = null
class Forma{
    constructor(base, altura){
        this.base = Number(base)
        this.altura = Number(altura)
    }

    CalcAre(){
        return area = this.base*this.altura
    }

    CalcPer(){
        return (this.base*2)+(this.altura*2)
    }


    get ObAr(){
        return CalcAre();
    }
    get Obpe(){
        return this.CalcPer();
    }
}


let rectangulo1 = new Forma(120,60)

console.log(rectangulo1.CalcAre());
console.log(rectangulo1.CalcPer());