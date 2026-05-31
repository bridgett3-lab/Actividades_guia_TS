// Reto 5: Etiquetas de Artículo con Set
// 1. Crea un Set para las etiquetas de un artículo de blog
const etiquetas = new Set<string>();

// 2. Intenta agregar 'tecnología', 'IA', 'tecnología', 'desarrollo', 'IA' usando .add()
etiquetas.add('tecnología');
etiquetas.add('IA');
etiquetas.add('tecnología'); // Duplicado -> El Set lo ignorará automáticamente
etiquetas.add('desarrollo');
etiquetas.add('IA');         // Duplicado -> El Set lo ignorará automáticamente

// 3. Imprime el tamaño y los elementos
console.log("--- Estado Inicial del Set ---");
console.log(`Tamaño del Set: ${etiquetas.size}`); 
// Resultado esperado: 3 (porque omitió los 2 duplicados)

console.log("Elementos del Set:");
etiquetas.forEach(etiqueta => console.log(`• ${etiqueta}`));
// Mostrará solo: tecnología, IA, desarrollo

// 4. Verifica si tiene la etiqueta 'IA' usando .has()
const tieneIA = etiquetas.has('IA');
console.log(`\n¿El artículo tiene la etiqueta 'IA'?: ${tieneIA}`); 
// Resultado esperado: true

// 5. Elimina 'desarrollo' usando .delete() y muestra el Set final
console.log("\n--- Eliminando etiqueta 'desarrollo' ---");
etiquetas.delete('desarrollo');

console.log("Set final resultante:");
etiquetas.forEach(etiqueta => console.log(`• ${etiqueta}`));
// Resultado esperado: tecnología, IA