function calcularConsumo(potencia: number, tiempo: number): number {
  return potencia * tiempo;
}

const potenciaSierra: number = 150;
const tiempoCorte: number = 2;
const consumoTotal: number = calcularConsumo(potenciaSierra, tiempoCorte);

console.log(`El consumo de la sierra es: ${consumoTotal} kWh`);

function calcularPotenciaEfectiva(potenciaNominal: number, eficiencia: number, perdidas: number): number {
  return potenciaNominal * eficiencia - perdidas;
}

const potencianominal: number = 200;
const eficiencia: number = 0.85;
const perdidas: number = 10;

const potenciaEfectiva: number = calcularPotenciaEfectiva(potencianominal, eficiencia, perdidas);
console.log(`La potencia efectiva de la sierra es: ${potenciaEfectiva} kW`);

function puedoCortar(energia: number , consumo: number, reserva: number, temperatura: number, durezaMadera: number): boolean {
  const energiaDisponible: number = energia - consumo - reserva;
  const energiaRequerida: number = temperatura * durezaMadera;

  return energiaDisponible >= energiaRequerida;
}

const autorizado: boolean = puedoCortar(100, 20, 10, 30, 1.5);
console.log(`¿Puedo cortar? ${autorizado ? 'Sí' : 'No'}`);

function calcularBalance(tablasCortadas:number, tablasUsadas:number, horas: number):
{
    balancePorHora: number;
    balanceTotal: number;
    sobrante: boolean;
    observaciones : string;
} {
  const balancePorHora: number = tablasCortadas - tablasUsadas;
  const balanceTotal: number = balancePorHora * horas;
  const sobrante : boolean = tablasCortadas > tablasUsadas;
  return { balancePorHora, balanceTotal, sobrante, observaciones: sobrante ? 'Las tablas cortadas exceden las usadas' : 'Las tablas usadas exceden las cortadas' };
}

const balance = calcularBalance(500, 300, 5);
console.log(balance);
console.log(`Balance por hora: ${balance.balancePorHora}`);
console.log(`Balance total: ${balance.balanceTotal}`);
console.log(`¿Tablas cortadas superiores a las usadas? ${balance.sobrante ? 'Sí' : 'No'}`);

interface estadoSierra {
    energia: number,
    consumo: number,
    reserva: number,
    temperatura: number,
    durezaMadera: number
}

function evaluarEstadoSierra(estado: estadoSierra): string {
  const { energia, consumo, reserva, temperatura, durezaMadera } = estado;
  const puedeCortar = energia - consumo  >= reserva && temperatura <= 100 * durezaMadera;

  if ( puedeCortar) {
    return 'La sierra está en condiciones de cortar.';
  } else {
    return 'La sierra no está en condiciones de cortar.';
  }
}

const estadoActual: estadoSierra = {
  energia: 120,
  consumo: 30,
  reserva: 20,
  temperatura: 80,
  durezaMadera: 1.2
};

const resultadoEvaluacion: string = evaluarEstadoSierra(estadoActual);
console.log(resultadoEvaluacion);
