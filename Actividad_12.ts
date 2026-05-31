// Reto 12: Estudiantes Destacados
interface Estudiante {
  nombre: string;
  promedio: number;
  asistencia: number; // porcentaje
}

const estudiantes: Estudiante[] = [
  { nombre: "Ana", promedio: 4.5, asistencia: 95 },
  { nombre: "Luis", promedio: 3.8, asistencia: 92 },
  { nombre: "María", promedio: 4.2, asistencia: 88 },
  { nombre: "Carlos", promedio: 4.0, asistencia: 91 },
  { nombre: "Sofía", promedio: 4.8, asistencia: 98 }
];

const destacados = estudiantes.filter(
  estudiante => estudiante.promedio >= 4.0 && estudiante.asistencia > 90
);

const nombresDestacados = destacados.map(estudiante => estudiante.nombre).join(", ");

console.log(`Cantidad de estudiantes destacados: ${destacados.length}`);
console.log(`Nombres: ${nombresDestacados}`);

export {};
