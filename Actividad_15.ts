// Reto 15: Notas Finales de Estudiantes
const notasFinales: number[] = [4.5, 2.8, 3.0, 1.9, 5.0, 3.7];

notasFinales.forEach((nota, indice) => {
  const numeroEstudiante = indice + 1;
  const estado = nota >= 3.0 ? "APROBADO" : "REPROBADO";
  console.log(`Estudiante ${numeroEstudiante}: nota ${nota.toFixed(1)} - ${estado}`);
});