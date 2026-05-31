// Reto 21: Búsqueda de Empleados
interface Empleado {
  id: number;
  nombre: string;
  cargo: string;
  salario: number;
}

const empleados: Empleado[] = [
  { id: 1, nombre: "Ana", cargo: "Desarrolladora", salario: 45000 },
  { id: 2, nombre: "Luis", cargo: "QA", salario: 38000 },
  { id: 3, nombre: "María", cargo: "Analista", salario: 42000 },
  { id: 4, nombre: "Juan", cargo: "Soporte", salario: 35000 },
  { id: 5, nombre: "Camila", cargo: "Gerente", salario: 60000 },
  { id: 6, nombre: "Pedro", cargo: "Diseñador", salario: 39000 }
];

const empleadoId5 = empleados.find(empleado => empleado.id === 5);
const indiceEmpleadoId5 = empleados.findIndex(empleado => empleado.id === 5);
const existeGerente = empleados.some(empleado => empleado.cargo === "Gerente");

console.log("Empleado con id 5:", empleadoId5);
console.log("Posición del empleado con id 5:", indiceEmpleadoId5);
console.log("¿Existe algún Gerente?:", existeGerente);

export {};