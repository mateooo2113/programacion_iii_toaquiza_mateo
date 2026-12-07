console.log("Enumeraciones en TypeScript");
enum Madera {
  Roble = "Roble",
  Pino = "Pino",
  Cedro = "Cedro",
}

const maderaFavorita: Madera = Madera.Pino;
console.log(`Madera favorita: ${maderaFavorita}`);

enum EstadoPedido {
  EnTaller = 1,
  Entregado,
  Pendiente,
}

const estadoActual: EstadoPedido = EstadoPedido.EnTaller;
console.log(`Estado actual del pedido: ${estadoActual}`);

console.log("Uniones en Typescript");
type CodigoPedido = number | string;

const pedido1: CodigoPedido = 123;
console.log(`Pedido 1: ${pedido1}`);

const pedido2: CodigoPedido = "PED123";
console.log(`Pedido 2: ${pedido2}`);

type ResultadoEntrega = "Exitoso" | "Error";

const resultado1: ResultadoEntrega = "Exitoso";
console.log(`Resultado 1: ${resultado1}`);

console.log("uniones de literal types en TypeScript");
type Acabado = "Brillante" | "Mate" | "Natural" | "Rústico";

const acabado1: Acabado = "Brillante";
console.log(`Acabado 1: ${acabado1}`);

const acabado2: Acabado = "Natural";
console.log(`Acabado 2: ${acabado2}`);


type Sillas = 1 | 2 | 3 | 4 | 5 | 6;
const sillas: Sillas = 4;
console.log(`Sillas del comedor: ${sillas}`);

