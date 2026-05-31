// Reto 14: Tarjetas de Empleados
interface Empleado {
  nombre: string;
  cargo: string;
  salario: number;
}

const empleados: Empleado[] = [
  { nombre: "Laura", cargo: "Desarrolladora", salario: 4500 },
  { nombre: "Miguel", cargo: "Diseñador", salario: 3800 },
  { nombre: "Paula", cargo: "Gerente de proyecto", salario: 5200 },
  { nombre: "Andrés", cargo: "QA", salario: 3400 }
];

const tarjetas = empleados.map(
  empleado => `🏷 ${empleado.nombre} - ${empleado.cargo} - $${empleado.salario}`
);

tarjetas.forEach(tarjeta => console.log(tarjeta));