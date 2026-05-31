// Reto 2: Biblioteca de Libros
// 1. Creamos un array con los puntajes de 8 jugadores
const puntajes: number[] = [450, 120, 890, 320, 750, 980, 610, 200];
console.log("Puntajes originales:", puntajes);

// 2. Ordenarlo de mayor a menor (sin modificar el original)
// Usamos [...puntajes] para crear una copia y que el original quede intacto
const puntajesOrdenados = [...puntajes].sort((a, b) => b - a);
console.log("Ordenados de mayor a menor:", puntajesOrdenados);

// 3. Obtener los 3 mejores con slice (desde el índice 0 hasta el 3 sin incluirlo)
const top3 = puntajesOrdenados.slice(0, 3);
console.log("Top 3 jugadores:", top3); 
// Resultado esperado: [980, 890, 750]

// 4. Calcular la suma de esos 3 utilizando reduce
const sumaTop3 = top3.reduce((acumulador, puntaje) => acumulador + puntaje, 0);
console.log("Suma del top 3:", sumaTop3);

// 5. Mostrar el promedio del top 3
const promedioTop3 = sumaTop3 / top3.length;
console.log("Promedio del top 3:", promedioTop3);

// Verificación final de que el array original no cambió:
console.log("Verificación - Array original intacto:", puntajes);

export {};
