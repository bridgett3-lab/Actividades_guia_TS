//Reto 10: Países visitados únicos
const paisesVisitados = [
  "España",
  "México",
  "Brasil",
  "España",
  "Japón",
  "México",
  "Perú",
  "Argentina",
  "Brasil"
];

const paisesUnicos = new Set(paisesVisitados);
const listaOrdenada = Array.from(paisesUnicos).sort((a, b) => a.localeCompare(b, "es"));

console.log("Países visitados:", paisesVisitados);
console.log("Número de países distintos visitados:", paisesUnicos.size);
console.log("Lista ordenada de países únicos:", listaOrdenada);