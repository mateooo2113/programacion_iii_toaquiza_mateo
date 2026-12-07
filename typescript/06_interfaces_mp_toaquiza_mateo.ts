type Carpintero = {
    nombre: string;
    edad: number;
    correo: string;
    activo: boolean;
};

const carpintero1: Carpintero = {
    nombre: "Carlos",
    edad: 30,
    correo: "carlos@decowood.com",
    activo: true
};
console.log(`Carpintero 1: ${carpintero1.nombre}, ${carpintero1.edad}, ${carpintero1.correo}, ${carpintero1.activo}`);

interface Mueble{
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
}

const mueble1: Mueble = {
    id: 1,
    nombre: "Mesa de Comedor",
    precio: 500,
    disponible: true,
};

console.log(`Mueble 1: ${mueble1.nombre}, Precio: $${mueble1.precio}, Disponible: ${mueble1.disponible}`);

const mueble2: Mueble = {
    id: 2,
    nombre: "Silla Rústica",
    precio: 50,
    disponible: false,
};

console.log(`Mueble 2: ${mueble2.nombre}, Precio: $${mueble2.precio}, Disponible: ${mueble2.disponible}`);

const muebles: Array<Mueble> = [mueble1, mueble2];
console.log("Lista de muebles:");
muebles.forEach((mueble) => {
    console.log(`Nombre: ${mueble.nombre}, Precio: $${mueble.precio}, Disponible: ${mueble.disponible}`);
});
