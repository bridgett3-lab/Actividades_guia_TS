// Reto 35: Jerarquía de Figuras 
// 1. Crea una clase abstracta Figura con método abstracto area().
abstract class Figura {
  abstract area(): number;
}

// 2. Crea tres hijas: Circulo, Rectangulo, Triangulo, cada una con sus propiedades.
// 3. Cada una implementa area().

class Circulo extends Figura {
  radio: number;

  constructor(radio: number) {
    super();
    this.radio = radio;
  }

  area(): number {
    return Math.PI * Math.pow(this.radio, 2);
  }
}

class Rectangulo extends Figura {
  base: number;
  altura: number;

  constructor(base: number, altura: number) {
    super();
    this.base = base;
    this.altura = altura;
  }

  area(): number {
    return this.base * this.altura;
  }
}

class Triangulo extends Figura {
  base: number;
  altura: number;

  constructor(base: number, altura: number) {
    super();
    this.base = base;
    this.altura = altura;
  }

  area(): number {
    return (this.base * this.altura) / 2;
  }
}

// 4. Crea un array de Figura.
const misFiguras: Figura[] = [
  new Circulo(5),          // Círculo con radio de 5
  new Rectangulo(4, 6),    // Rectángulo con base 4 y altura 6
  new Triangulo(4, 5)      // Triángulo con base 4 y altura 5
];

console.log("📐 Calculando áreas de las figuras:\n");

// 5. Recórrelo e imprime el área de cada una.
misFiguras.forEach((figura, index) => {
  // Usamos el constructor.name para saber qué tipo de figura es al imprimir
  const nombreFigura = figura.constructor.name;
  
  // .toFixed(2) nos ayuda a redondear a 2 decimales para que se vea más limpio
  console.log(`Figura ${index + 1} (${nombreFigura}): Su área es ${figura.area().toFixed(2)}`);
});