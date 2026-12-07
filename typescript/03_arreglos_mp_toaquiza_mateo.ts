const tablas: number[] = [1, 2, 3, 4, 5];
console.log(`Arreglo de tablas: ${tablas}`);

const carpinteros: Array<string> = ["Carlos", "María", "José"];
console.log(`Arreglo de carpinteros: ${carpinteros}`);

const entregados: boolean[] = [true, false, true];
console.log(`Arreglo de entregados: ${entregados}`);

console.log(`Primera tabla: `,tablas[0]);
console.log(`Segundo carpintero: `,carpinteros[1]);
console.log(`Tercer valor entregado: `,entregados[2]);

tablas[2] = 10;
console.log(`Arreglo de tablas modificado: ${tablas}`);


carpinteros.push("Lucía");
console.log(`Arreglo de carpinteros modificado: ${carpinteros}`);

entregados.pop();
console.log(`Arreglo de entregados modificado: ${entregados}`);

console.log(`Longitud del arreglo de tablas: ${tablas.length}`);
console.log(`Longitud del arreglo de carpinteros: ${carpinteros.length}`);
console.log(`Longitud del arreglo de entregados: ${entregados.length}`);


type Mueble = {
    id : number;
    nombre: string;
    precio: number;
    disponible: boolean;
};
const mueble1: Mueble = {
    id: 1,
    nombre: "Mesa de Comedor",
    precio: 500,
    disponible: true,
};

const mueble2: Mueble = {
    id: 2,
    nombre: "Estantería",
    precio: 300,
    disponible: false,
};

const mueble3: Mueble = {
    id: 3,
    nombre: "Silla Rústica",
    precio: 50,
    disponible: true,
};

const muebles: Mueble[] = [mueble1, mueble2, mueble3];
console.log(`Arreglo de muebles: `, muebles);
const catalogo: Mueble[] = [
    { id: 1, nombre: "Repisa de Pino", precio: 19.99, disponible: true },
    { id: 2, nombre: "Banco de Cedro", precio: 39.99, disponible: false },
    { id: 3, nombre: "Velador de Roble", precio: 59.99, disponible: true },
];

console.log(`Catálogo de muebles: `, catalogo);

if (catalogo.length > 0) {
console.log(`Primer mueble del catálogo: `, catalogo[0]);
console.log(`Segundo mueble del catálogo: `, catalogo[1]);
console.log(`Tercer mueble del catálogo: `, catalogo[2]);
} else {
    console.log("El catálogo de muebles está vacío.");
}

const mueblesDisponibles: Mueble[] = catalogo.filter(mueble => mueble.disponible);
console.log(`Muebles disponibles: `, mueblesDisponibles);

const nombresMuebles: string[] = catalogo.map(mueble => mueble.nombre);
console.log(`Nombres de muebles: `, nombresMuebles);
