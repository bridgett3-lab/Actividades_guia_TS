// Reto 17: Promedio de Notas de un Curso
const notasCurso: number[] = [4.2, 3.8, 4.5, 2.9, 3.0, 4.1, 3.7, 4.0, 2.5, 5.0];

const sumaTotal = notasCurso.reduce((acumulador, nota) => acumulador + nota, 0);
const promedio = sumaTotal / notasCurso.length;

console.log(`Suma total: ${sumaTotal.toFixed(2)}`);
console.log(`Promedio: ${promedio.toFixed(2)}`);