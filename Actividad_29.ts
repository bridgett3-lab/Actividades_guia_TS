// Reto 29: Gestión de Productos
class Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;

  constructor(id: number, nombre: string, precio: number, stock: number) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }

  aumentarPrecio(porcentaje: number): void {
    if (porcentaje < 0) {
      console.log("El porcentaje no puede ser negativo.");
      return;
    }
    const aumento = this.precio * (porcentaje / 100);
    this.precio += aumento;
    console.log(`Precio aumentado en ${porcentaje}%. Nuevo precio: $${this.precio.toFixed(2)}`);
  }

  reducirStock(cantidad: number): void {
    if (cantidad <= 0) {
      console.log("La cantidad debe ser mayor a 0.");
      return;
    }
    if (cantidad > this.stock) {
      console.log("Stock insuficiente.");
      return;
    }
    this.stock -= cantidad;
    console.log(`${cantidad} unidad(es) vendida(s). Stock restante: ${this.stock}`);
  }

  mostrarFicha(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Precio: $${this.precio.toFixed(2)}`);
    console.log(`Stock: ${this.stock} unidades`);
  }
}

const producto = new Producto(101, "Laptop", 1200, 10);

console.log("=== Ficha inicial del producto ===");
producto.mostrarFicha();

console.log("\n=== Aumentando precio en 15% ===");
producto.aumentarPrecio(15);

console.log("\n=== Reduciendo stock (venta de 3 unidades) ===");
producto.reducirStock(3);

console.log("\n=== Ficha final del producto ===");
producto.mostrarFicha();
export {};
