// Reto 30: clase Estudiante con Notas
class Estudiante {
  readonly codigo: string;
  public nombre: string;
  private notas: number[];

  constructor(codigo: string, nombre: string) {
    this.codigo = codigo;
    this.nombre = nombre;
    this.notas = [];
  }

  agregarNota(n: number): void {
    if (n < 0 || n > 5) {
      console.log("La nota debe estar entre 0 y 5.");
      return;
    }
    this.notas.push(n);
    console.log(`Nota ${n} agregada a ${this.nombre}`);
  }

  promedio(): number {
    if (this.notas.length === 0) {
      return 0;
    }
    const suma = this.notas.reduce((total, nota) => total + nota, 0);
    return suma / this.notas.length;
  }

  aprobado(): boolean {
    return this.promedio() >= 3.0;
  }

  mostrarResumen(): void {
    console.log(`\nEstudiante: ${this.nombre} (${this.codigo})`);
    console.log(`Notas: ${this.notas.join(", ")}`);
    console.log(`Promedio: ${this.promedio().toFixed(2)}`);
    console.log(`Estado: ${this.aprobado() ? "APROBADO" : "REPROBADO"}`);
  }
}

const estudiante = new Estudiante("2024001", "Carlos García");

console.log("=== Agregando cinco notas ===");
estudiante.agregarNota(4.0);
estudiante.agregarNota(3.5);
estudiante.agregarNota(4.2);
estudiante.agregarNota(3.8);
estudiante.agregarNota(4.5);

console.log("=== Resumen final ===");
estudiante.mostrarResumen();

export {};
