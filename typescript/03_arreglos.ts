const numeros: number[] = [1, 2, 3, 4, 5];
console.log(`Arreglo de números: ${numeros}`);

const nombres: Array<string> = ["Juan", "María", "Pedro"];
console.log(`Arreglo de nombres: ${nombres}`);

const booleanos: boolean[] = [true, false, true];
console.log(`Arreglo de booleanos: ${booleanos}`);

// Accediendo a elementos del arreglo
console.log(`Primer número: `,numeros[0]);
console.log(`Segundo nombre: `,nombres[1]);
console.log(`Tercer valor booleano: `,booleanos[2]);

// Modificando elementos del arreglo
numeros[2] = 10;
console.log(`Arreglo de números modificado: ${numeros}`);

//incluir un nuevo elemento al arreglo

nombres.push("Ana");
console.log(`Arreglo de nombres modificado: ${nombres}`);

// Eliminar un elemento del arreglo
booleanos.pop();
console.log(`Arreglo de booleanos modificado: ${booleanos}`);

//longitud del arreglo
console.log(`Longitud del arreglo de números: ${numeros.length}`);
console.log(`Longitud del arreglo de nombres: ${nombres.length}`);
console.log(`Longitud del arreglo de booleanos: ${booleanos.length}`);


type Producto = {
    id : number;
    nombre: string;
    precio: number;
    disponible: boolean;
};
//Forma1
const producto1: Producto = {
    id: 1,
    nombre: "Monitor",
    precio: 500,
    disponible: true,
};

const producto2: Producto = {
    id: 2,
    nombre: "Impresora",
    precio: 300,
    disponible: false,
};

const producto3: Producto = {
    id: 3,
    nombre: "Teclado",
    precio: 50,
    disponible: true,
};

const productos: Producto[] = [producto1, producto2, producto3];
console.log(`Arreglo de productos: `, productos);
//Forma2
const catalago: Producto[] = [
    { id: 1, nombre: "Camiseta", precio: 19.99, disponible: true },
    { id: 2, nombre: "Pantalón", precio: 39.99, disponible: false },
    { id: 3, nombre: "Zapatos", precio: 59.99, disponible: true },
];

console.log(`Catálogo de productos: `, catalago);

// Accediendo a propiedades de los objetos en el arreglo
if (catalago.length > 0) {
console.log(`Primer producto del catálogo: `, catalago[0]);
console.log(`Segundo producto del catálogo: `, catalago[1]);
console.log(`Tercer producto del catálogo: `, catalago[2]);
} else {
    console.log("El catálogo de productos está vacío.");
}

//Filtrando productos disponibles
const productosDisponibles: Producto[] = catalago.filter(producto => producto.disponible);
console.log(`Productos disponibles: `, productosDisponibles);

//Mapeando nombres de productos
const nombresProductos: string[] = catalago.map(producto => producto.nombre);
console.log(`Nombres de productos: `, nombresProductos);
