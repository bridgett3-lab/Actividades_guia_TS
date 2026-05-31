// Reto 25: Registro de Cursos y Créditos
interface Curso {
  codigo: string;
  nombre: string;
  creditos: number;
  aprobado: boolean;
}

const cursos: Curso[] = [
  { codigo: "INF101", nombre: "Introducción a la programación", creditos: 4, aprobado: true },
  { codigo: "MAT202", nombre: "Álgebra y geometría", creditos: 3, aprobado: false },
  { codigo: "FIS103", nombre: "Física básica", creditos: 4, aprobado: true },
  { codigo: "HIS120", nombre: "Historia universal", creditos: 2, aprobado: true },
  { codigo: "ING150", nombre: "Inglés técnico", creditos: 3, aprobado: false }
];

console.log("Cursos:");
cursos.forEach(curso => {
  console.log(`- ${curso.codigo}: ${curso.nombre} (${curso.creditos} créditos) - ${curso.aprobado ? "APROBADO" : "NO APROBADO"}`);
});

const cursosAprobados = cursos.filter(curso => curso.aprobado);
const creditosAprobados = cursosAprobados.reduce((total, curso) => total + curso.creditos, 0);
const porcentajeAprobados = (cursosAprobados.length / cursos.length) * 100;

console.log(`\nTotal de créditos aprobados: ${creditosAprobados}`);
console.log(`Porcentaje de cursos aprobados: ${porcentajeAprobados.toFixed(2)}%`);