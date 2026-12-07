class Sierra{
    nombre:string;
    energia: number;
    constructor(nombre: string, energia:number){
        this.nombre = nombre;
        this.energia = energia;
    }

    cortar(consumo: number, reserva: number): void{
        if(consumo > this.energia){
            throw new Error('El consumo no puede ser mayor que la energia disponible')
        }
        this.energia -= consumo + reserva;
        console.log(`${this.nombre} ha cortado. Energia restante: ${this.energia}`)
    }

}

const sierraCircular = new Sierra('Sierra Circular', 7000);
const sierraCaladora = new Sierra('Sierra Caladora', 5000);
const sierraDeMesa = new Sierra('Sierra de Mesa', 6000);

console.log('Nombre de la sierra: ', sierraCircular.nombre);
console.log('Energía de la sierra: ', sierraCircular.energia);

sierraCircular.cortar(3000,1000)
