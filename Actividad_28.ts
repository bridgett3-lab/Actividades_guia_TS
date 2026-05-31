// Reto 28: Cuenta bancaria
class CuentaBancaria {
  titular: string;
  numero: string;
  saldo: number;

  constructor(titular: string, numero: string) {
    this.titular = titular;
    this.numero = numero;
    this.saldo = 0;
  }

  depositar(monto: number): void {
    if (monto <= 0) {
      console.log("El monto debe ser mayor a 0.");
      return;
    }
    this.saldo += monto;
    console.log(`Depósito de $${monto} realizado. Nuevo saldo: $${this.saldo.toFixed(2)}`);
  }

  retirar(monto: number): void {
    if (monto <= 0) {
      console.log("El monto debe ser mayor a 0.");
      return;
    }
    if (monto > this.saldo) {
      console.log("Fondos insuficientes para retirar.");
      return;
    }
    this.saldo -= monto;
    console.log(`Retiro de $${monto} realizado. Nuevo saldo: $${this.saldo.toFixed(2)}`);
  }

  consultarSaldo(): void {
    console.log(`Saldo de la cuenta ${this.numero} (${this.titular}): $${this.saldo.toFixed(2)}`);
  }
}

const cuenta = new CuentaBancaria("Juan Pérez", "1234567890");

console.log("=== Operaciones bancarias ===\n");
cuenta.consultarSaldo();

console.log("\n--- Depósito 1 ---");
cuenta.depositar(5000);

console.log("\n--- Depósito 2 ---");
cuenta.depositar(3000);

console.log("\n--- Retiro ---");
cuenta.retirar(2500);

console.log("\n--- Saldo final ---");
cuenta.consultarSaldo();
export {};
