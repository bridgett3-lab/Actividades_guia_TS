//Reto 9: Sistema de etiquetas para un artículo de blog
const etiquetas: Set<string> = new Set();

etiquetas.add("tecnología");
etiquetas.add("IA");
etiquetas.add("tecnología");
etiquetas.add("desarrollo");
etiquetas.add("IA");

console.log("Tamaño del set:", etiquetas.size);
console.log("Elementos del set:", etiquetas);
console.log("¿Contiene 'IA'?:", etiquetas.has("IA"));

etiquetas.delete("desarrollo");
console.log("Set final:", etiquetas);
export {};  