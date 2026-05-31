// Reto 27: Biblioteca de Libros
class Libro {
  titulo: string;
  autor: string;
  paginas: number;
  prestado: boolean;

  constructor(titulo: string, autor: string, paginas: number) {
    this.titulo = titulo;
    this.autor = autor;
    this.paginas = paginas;
    this.prestado = false;
  }

  prestar(): void {
    if (this.prestado) {
      console.log(`"${this.titulo}" ya está prestado.`);
    } else {
      this.prestado = true;
      console.log(`"${this.titulo}" ha sido prestado.`);
    }
  }

  devolver(): void {
    if (!this.prestado) {
      console.log(`"${this.titulo}" no estaba prestado.`);
    } else {
      this.prestado = false;
      console.log(`"${this.titulo}" ha sido devuelto.`);
    }
  }

  estado(): void {
    const estatus = this.prestado ? "prestado" : "disponible";
    console.log(`${this.titulo} - ${this.autor} (${this.paginas} págs.) - Estado: ${estatus}`);
  }
}

const libro1 = new Libro("Don Quijote", "Miguel de Cervantes", 1072);
const libro2 = new Libro("1984", "George Orwell", 328);

console.log("=== Estado inicial ===");
libro1.estado();
libro2.estado();

console.log("\n=== Prestando libro1 ===");
libro1.prestar();

console.log("\n=== Estado después del préstamo ===");
libro1.estado();
libro2.estado();

console.log("\n=== Devolviendo libro1 ===");
libro1.devolver();

console.log("\n=== Estado final ===");
libro1.estado();
libro2.estado();
export {};
