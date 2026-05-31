// Reto 22: Ranking de Jugadores
interface Jugador {
  nombre: string;
  puntaje: number;
}

const jugadores: Jugador[] = [
  { nombre: "Sofía", puntaje: 95 },
  { nombre: "Mateo", puntaje: 88 },
  { nombre: "Camila", puntaje: 102 },
  { nombre: "Andrés", puntaje: 77 },
  { nombre: "Lucía", puntaje: 91 }
];

const ranking: Jugador[] = [...jugadores].sort((a, b) => b.puntaje - a.puntaje);
const top3 = ranking.slice(0, 3) as Jugador[];
const nombres = ranking.map(jugador => jugador.nombre).join(", ");

console.log("Top 3 jugadores:");
top3.forEach((jugador: Jugador, index: number) => {
  console.log(`🏆 ${index + 1}. ${jugador.nombre} - ${jugador.puntaje}`);
});

console.log("Nombres en el ranking:", nombres);

export {};
