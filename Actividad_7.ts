//Reto 7: Agenda telefónica usando Map<string, string>
let agenda: Map<string, string> = new Map();

// 1. Agregar cinco contactos
agenda.set("Juan", "555-0001");
agenda.set("María", "555-0002");
agenda.set("Pedro", "555-0003");
agenda.set("Ana", "555-0004");
agenda.set("Carlos", "555-0005");

console.log("=== Contactos agregados ===");
console.log(agenda);

// 2. Buscar y mostrar el teléfono de dos contactos específicos
console.log("\n=== Búsqueda de contactos ===");
let contacto1 = "Juan";
let telefono1 = agenda.get(contacto1);
console.log(`Teléfono de ${contacto1}: ${telefono1}`);

let contacto2 = "María";
let telefono2 = agenda.get(contacto2);
console.log(`Teléfono de ${contacto2}: ${telefono2}`);

// 3. Eliminar uno
console.log("\n=== Eliminando contacto ===");
let contactoEliminar = "Carlos";
agenda.delete(contactoEliminar);
console.log(`Se eliminó a ${contactoEliminar}`);

// 4. Recorrer y mostrar todos los contactos restantes
console.log("\n=== Contactos restantes ===");
agenda.forEach((telefono, nombre) => {
  console.log(`${nombre}: ${telefono}`);
});

console.log(`\nTotal de contactos: ${agenda.size}`);

export {};
