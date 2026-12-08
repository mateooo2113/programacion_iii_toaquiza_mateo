let lecturaSensor: any = "8500";
lecturaSensor = 8500;
lecturaSensor = true;
lecturaSensor = null;


let lecturaSensor2: any = "8500";
lecturaSensor2 = 8500;

let recargarEnergia: number = 1500;
const energiaTotal = lecturaSensor2 + recargarEnergia;
console.log("Energia total: " + energiaTotal); // 

const lecturaSensor3: unknown = "8500";
if (typeof lecturaSensor3 === "string") {
  const energiaTotal3 = parseInt(lecturaSensor3) + recargarEnergia;
  console.log("Energia total: " + energiaTotal3);
} else {
  console.log("El valor de lecturaSensor3 no es una cadena de texto.");
}

function emergenciaReator(mensaje: string): never{
    throw new Error(mensaje);
}

const temperatura : number = 1200;
const limiteCritico : number = 1000;

if (temperatura > limiteCritico) {
    emergenciaReator("Temperatura crítica alcanzada, activando protocolo de emergencia.");
}

console.log("El sistema de monitoreo del reactor está funcionando correctamente.");