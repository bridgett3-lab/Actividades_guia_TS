// Reto 31: Cuenta bancaria con validación
class Cuenta {
  private _saldo: number;
  private _titular: string;

  constructor(titular: string, saldoInicial: number = 0) {
    this._titular = titular;
    this._saldo = saldoInicial;
  }

  // Getter para saldo (solo lectura)
  get saldo(): number {
    return this._saldo;
  }

  // Getter para titular
  get titular(): string {
    return this._titular;
  }

  // Setter para titular con validación
  set titular(nuevoTitular: string) {
    if (nuevoTitular.trim() === "") {
      console.log("El nombre del titular no puede estar vacío.");
      return;
    }
    this._titular = nuevoTitular;
    console.log(`Titular actualizado a: ${this._titular}`);
  }

  // Método depositar con validación
  depositar(monto: number): void {
    if (monto <= 0) {
      console.log("❌ Error: El monto debe ser positivo.");
      return;
    }
    this._saldo += monto;
    console.log(`✅ Depósito de $${monto} realizado. Nuevo saldo: $${this._saldo.toFixed(2)}`);
  }

  mostrarInfo(): void {
    console.log(`\nTitular: ${this._titular}`);
    console.log(`Saldo: $${this._saldo.toFixed(2)}`);
  }
}

const cuenta = new Cuenta("María López", 1000);

console.log("=== Estado inicial ===");
cuenta.mostrarInfo();

console.log("\n=== Pruebas de depósito ===");
cuenta.depositar(500);
cuenta.depositar(-200);
cuenta.depositar(0);
cuenta.depositar(750);

console.log("\n=== Intentando actualizar titular ===");
cuenta.titular = "Ana García";
cuenta.titular = "";
cuenta.titular = "Carlos Ruiz";

console.log("\n=== Estado final ===");
cuenta.mostrarInfo();
console.log(`Acceso readonly a saldo: ${cuenta.saldo}`);
export {};
