// Reto 32: Estudiante con promedio calculado
class Estudiante {
  private _notas: number[] = [];

  // Getter notas: devuelve una copia del array
  get notas(): number[] {
    return [...this._notas];
  }

  // Setter notas: valida que todas estén entre 0 y 5
  set notas(notasNuevas: number[]) {
    const sonValidas = notasNuevas.every(nota => nota >= 0 && nota <= 5);
    
    if (!sonValidas) {
      console.log("❌ Error: Todas las notas deben estar entre 0 y 5.");
      return;
    }
    
    this._notas = notasNuevas;
    console.log(`✅ Notas actualizadas: ${this._notas.join(", ")}`);
  }

  // Getter promedio: calculado automáticamente
  get promedio(): number {
    if (this._notas.length === 0) {
      return 0;
    }
    const suma = this._notas.reduce((total, nota) => total + nota, 0);
    return suma / this._notas.length;
  }

  // Getter estado: devuelve APROBADO o REPROBADO
  get estado(): string {
    return this.promedio >= 3.0 ? "APROBADO" : "REPROBADO";
  }

  mostrarResumen(): void {
    console.log(`\n📋 Resumen de estudiante:`);
    console.log(`Notas: ${this.notas.join(", ")}`);
    console.log(`Promedio: ${this.promedio.toFixed(2)}`);
    console.log(`Estado: ${this.estado}`);
  }
}

const estudiante = new Estudiante();

console.log("=== Asignando notas válidas ===");
estudiante.notas = [4.0, 3.5, 4.2, 3.8];
estudiante.mostrarResumen();

console.log("\n=== Intentando asignar notas inválidas ===");
estudiante.notas = [4.0, 6.0, 3.5];

console.log("\n=== Asignando notas reprobatorias ===");
estudiante.notas = [2.5, 2.0, 2.8];
estudiante.mostrarResumen();

console.log("\n=== Acceso a getters individuales ===");
console.log(`Promedio: ${estudiante.promedio.toFixed(2)}`);
console.log(`Estado: ${estudiante.estado}`);