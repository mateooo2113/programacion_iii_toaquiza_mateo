type Medidas = [number, number];
const tabla: Medidas = [10, 20];
console.log(`Tabla: `, tabla);

const otraTabla: Medidas = [30, 40];
console.log(`Otra tabla: `, otraTabla);

console.log(`Ancho: `, tabla[0]);
console.log(`Largo: `, tabla[1]);

tabla[0] = 15;
tabla[1] = 25;
console.log(`Tabla modificada: `, tabla);

console.log(`Longitud de la tupla: `, tabla.length);

type RGB = [number, number, number];
const barniz: RGB = [255, 0, 0];
console.log(`Color RGB del barniz: `, barniz);

console.log(`Rojo: `, barniz[0]);
console.log(`Verde: `, barniz[1]);
console.log(`Azul: `, barniz[2]);

const a : [string, number] = ["Mesa", 30];
console.log("Tupla a: ", a);

console.log("Mueble: ", a[0]);
console.log("Cantidad: ", a[1]);

a[0] = "Silla";
a[1] = 25;
console.log("Tupla a modificada: ", a);


const tablasCortadas : number = 10;
const mueblesFabricados : number = 20;
const divisionTablas : [number, string] = mueblesFabricados===0
?[0, "Error: División por cero"]
:[tablasCortadas/mueblesFabricados, "Exitoso"];

const [resultado, estado] = divisionTablas;
if (estado === "Exitoso") {
    console.log("Tablas por mueble: " , resultado);
}
console.log("Estado de la división: " , estado);
