// Reto 33: Sistema de pagos
interface MedioPago {
  usuario: string;
  pagar(monto: number): void;
}

class PagoTarjeta implements MedioPago {
  usuario: string;
  numeroTarjeta: string;

  constructor(usuario: string, numeroTarjeta: string) {
    this.usuario = usuario;
    this.numeroTarjeta = numeroTarjeta;
  }

  pagar(monto: number): void {
    console.log(`💳 ${this.usuario} pagó $${monto} con tarjeta terminada en ${this.numeroTarjeta.slice(-4)}`);
  }
}

class PagoEfectivo implements MedioPago {
  usuario: string;

  constructor(usuario: string) {
    this.usuario = usuario;
  }

  pagar(monto: number): void {
    console.log(`💵 ${this.usuario} pagó $${monto} en efectivo`);
  }
}

class PagoTransferencia implements MedioPago {
  usuario: string;
  cuentaBancaria: string;

  constructor(usuario: string, cuentaBancaria: string) {
    this.usuario = usuario;
    this.cuentaBancaria = cuentaBancaria;
  }

  pagar(monto: number): void {
    console.log(`🏦 ${this.usuario} realizó transferencia de $${monto} desde cuenta ${this.cuentaBancaria}`);
  }
}

const mediosPago: MedioPago[] = [
  new PagoTarjeta("Ana García", "4532123456789012"),
  new PagoEfectivo("Luis Martínez"),
  new PagoTransferencia("María López", "CC-123-456"),
  new PagoTarjeta("Carlos Ruiz", "5105105105105100")
];

console.log("=== Procesando pagos ===\n");
mediosPago.forEach(medio => {
  medio.pagar(150);
});