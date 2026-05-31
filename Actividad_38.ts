// Reto 38: Repositorio genérico con ID
// 1. Crea una interface ConId con propiedad id: number.
interface ConId {
  id: number;
}

// 2. Crea una clase Repositorio<T extends ConId> con sus métodos.
class Repositorio<T extends ConId> {
  // Almacenamos los items en un array privado
  private items: T[] = [];

  // Método para agregar un nuevo item
  agregar(item: T): void {
    this.items.push(item);
  }

  // Método para buscar usando el ID
  buscarPorId(id: number): T | undefined {
    return this.items.find(item => item.id === id);
  }

  // Método para eliminar un item por su ID
  eliminar(id: number): void {
    // Filtramos el array dejando solo los que NO tengan el ID a eliminar
    this.items = this.items.filter(item => item.id !== id);
  }

  // Método para devolver todos los items
  todos(): T[] {
    return this.items;
  }
}

// ==========================================
// 🧪 PRUEBAS
// ==========================================

// 3. Pruébala con un array de productos y otro de usuarios, ambos con id.

// Definimos nuestras interfaces para las pruebas (deben extender/cumplir con ConId)
interface Producto extends ConId {
  nombre: string;
  precio: number;
}

interface Usuario extends ConId {
  username: string;
  email: string;
}

console.log("📦 --- Repositorio de PRODUCTOS ---");
const repoProductos = new Repositorio<Producto>();

repoProductos.agregar({ id: 1, nombre: "Laptop", precio: 1200 });
repoProductos.agregar({ id: 2, nombre: "Teclado Mecánico", precio: 80 });
repoProductos.agregar({ id: 3, nombre: "Ratón Inalámbrico", precio: 40 });

console.log("Todos los productos:", repoProductos.todos());
console.log("Buscando producto con ID 2:", repoProductos.buscarPorId(2));

repoProductos.eliminar(3);
console.log("Productos después de eliminar el ID 3:", repoProductos.todos());


console.log("\n👥 --- Repositorio de USUARIOS ---");
const repoUsuarios = new Repositorio<Usuario>();

repoUsuarios.agregar({ id: 101, username: "dev_ninja", email: "ninja@code.com" });
repoUsuarios.agregar({ id: 102, username: "ts_master", email: "master@ts.org" });

console.log("Todos los usuarios:", repoUsuarios.todos());
console.log("Buscando usuario con ID 101:", repoUsuarios.buscarPorId(101));