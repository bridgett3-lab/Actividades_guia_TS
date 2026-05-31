//reto 3: Agenda Telefónica con Map
// 1. Crea un Map<string, string> donde la clave es el nombre y el valor el teléfono
const agenda = new Map<string, string>();

// 2. Agrega cinco contactos usando el método .set(clave, valor)
agenda.set("Carlos", "555-1234");
agenda.set("Ana", "555-5678");
agenda.set("Luisa", "555-9012");
agenda.set("Pedro", "555-3456");
agenda.set("Sofía", "555-7890");

console.log("--- Agenda Inicial ---");
console.log(`Total de contactos: ${agenda.size}`);

// 3. Busca y muestra el teléfono de dos contactos específicos usando .get(clave)
console.log("\n--- Buscando Contactos ---");
const contacto1 = "Ana";
const contacto2 = "Pedro";

console.log(`El teléfono de ${contacto1} es: ${agenda.get(contacto1)}`); 
// Resultado: 555-5678
console.log(`El teléfono de ${contacto2} es: ${agenda.get(contacto2)}`); 
// Resultado: 555-3456

// 4. Elimina uno usando .delete(clave)
console.log("\n--- Eliminando Contacto ---");
const contactoAEliminar = "Carlos";
agenda.delete(contactoAEliminar);
console.log(`Se ha eliminado a "${contactoAEliminar}" de la agenda.`);

// 5. Recorre y muestra todos los contactos restantes
console.log("\n--- Contactos Restantes ---");
// Nota: En el forEach de un Map, el primer parámetro es el VALOR y el segundo es la CLAVE
agenda.forEach((telefono, nombre) => {
    console.log(`• Nombre: ${nombre} | Teléfono: ${telefono}`);
});

export {};
