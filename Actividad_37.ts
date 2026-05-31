// Reto 37:Pila Genérica
// 1. Crea una clase Pila<T> (La 'T' representa un tipo genérico)
class Pila<T> {
  // Usamos un array privado para almacenar los elementos internamente
  private items: T[] = [];

  // Método para agregar un elemento a la pila
  apilar(item: T): void {
    this.items.push(item);
  }

  // Método que retorna el último elemento y lo quita
  desapilar(): T | undefined {
    return this.items.pop();
  }

  // Método que retorna el último elemento sin quitarlo
  tope(): T | undefined {
    // Si la pila está vacía, retornará undefined
    return this.items[this.items.length - 1];
  }

  // Método que retorna true si está vacía o false si tiene elementos
  vacia(): boolean {
    return this.items.length === 0;
  }
}

// ==========================================
// 🧪 PRUEBAS
// ==========================================

console.log("🔢 --- Prueba la pila con NÚMEROS ---");
const pilaNumeros = new Pila<number>();

console.log(`¿La pila está vacía al inicio?: ${pilaNumeros.vacia()}`); // true

pilaNumeros.apilar(5);
pilaNumeros.apilar(10);
pilaNumeros.apilar(15);

console.log(`El elemento en el tope es: ${pilaNumeros.tope()}`); // 15 (No lo quita)
console.log(`Desapilando el último elemento: ${pilaNumeros.desapilar()}`); // 15 (Sí lo quita)
console.log(`El nuevo tope ahora es: ${pilaNumeros.tope()}`); // 10


console.log("\n🔤 --- Prueba la pila con STRINGS ---");
const pilaCadenas = new Pila<string>();

pilaCadenas.apilar("Manzana");
pilaCadenas.apilar("Banana");
pilaCadenas.apilar("Cereza");

console.log(`El elemento en el tope es: ${pilaCadenas.tope()}`); // Cereza
console.log(`Desapilando: ${pilaCadenas.desapilar()}`); // Cereza
console.log(`Desapilando: ${pilaCadenas.desapilar()}`); // Banana
console.log(`¿La pila está vacía ahora?: ${pilaCadenas.vacia()}`); // false (aún queda "Manzana")