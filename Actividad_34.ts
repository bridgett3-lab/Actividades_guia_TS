// Reto 34: Vehículos Contratados
interface Conducible {
  velocidadMax: number;
  arrancar(): void;
  detener(): void;
}

class Auto implements Conducible {
  velocidadMax: number = 200;
  marca: string;

  constructor(marca: string) {
    this.marca = marca;
  }

  arrancar(): void {
    console.log(`🚗 Auto ${this.marca} arrancó. Velocidad máxima: ${this.velocidadMax} km/h`);
  }

  detener(): void {
    console.log(`🚗 Auto ${this.marca} se detuvo.`);
  }
}

class Moto implements Conducible {
  velocidadMax: number = 220;
  modelo: string;

  constructor(modelo: string) {
    this.modelo = modelo;
  }

  arrancar(): void {
    console.log(`🏍️ Moto ${this.modelo} arrancó. Velocidad máxima: ${this.velocidadMax} km/h`);
  }

  detener(): void {
    console.log(`🏍️ Moto ${this.modelo} se detuvo.`);
  }
}

class Bicicleta implements Conducible {
  velocidadMax: number = 40;
  tipo: string;

  constructor(tipo: string) {
    this.tipo = tipo;
  }

  arrancar(): void {
    console.log(`🚲 Bicicleta ${this.tipo} comenzó a pedalear. Velocidad máxima: ${this.velocidadMax} km/h`);
  }

  detener(): void {
    console.log(`🚲 Bicicleta ${this.tipo} se detuvo.`);
  }
}

const vehiculos: Conducible[] = [
  new Auto("Toyota"),
  new Moto("Yamaha"),
  new Bicicleta("Montaña")
];

console.log("=== Simulación de vehículos ===\n");

vehiculos.forEach(vehiculo => {
  vehiculo.arrancar();
  console.log(`Velocidad máxima: ${vehiculo.velocidadMax} km/h`);
  vehiculo.detener();
  console.log("");
});