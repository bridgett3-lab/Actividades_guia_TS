//Reto 36: Animales Con Sus sonidos 
// 1. Crea una clase abstracta Animal con nombre y método abstracto hacerSonido().
// También agregamos el método comer() que todas las hijas heredarán.
abstract class Animal {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  // Método abstracto: Las clases hijas ESTÁN OBLIGADAS a implementarlo
  abstract hacerSonido(): void;

  // Método normal: Las clases hijas lo HEREDAN tal cual
  comer(): void {
    console.log(`${this.nombre} está comiendo... ¡Ñam ñam! 🍽️`);
  }
}

// 2. Crea Perro, Gato, Vaca que la extiendan, cada uno con su sonido.
class Perro extends Animal {
  hacerSonido(): void {
    console.log(`${this.nombre} dice: ¡Guau guau! 🐶`);
  }
}

class Gato extends Animal {
  hacerSonido(): void {
    console.log(`${this.nombre} dice: ¡Miau! 🐱`);
  }
}

class Vaca extends Animal {
  hacerSonido(): void {
    console.log(`${this.nombre} dice: ¡Muuu! 🐮`);
  }
}

// 3. Crea instancias...
const miPerro = new Perro("Firulais");
const miGato = new Gato("Michi");
const miVaca = new Vaca("Lola");

console.log("🎶 Escuchando a los animales:\n");

// ...y haz que hagan sus sonidos.
miPerro.hacerSonido();
miGato.hacerSonido();
miVaca.hacerSonido();

console.log("\n😋 Probando el método heredado comer():\n");

// Comprobamos que todos pueden comer usando el método de la clase padre
miPerro.comer();
miGato.comer();
miVaca.comer();