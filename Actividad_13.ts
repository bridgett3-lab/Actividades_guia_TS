//Reto 13: Convertidor de temperaturas de Celsius a Fahrenheit
const temperaturasCelsius: number[] = [0, 10, 20, 25, 30, 37];

const temperaturasFahrenheit = temperaturasCelsius.map(
  c => c * 9 / 5 + 32
);

console.log("Temperaturas en Celsius:", temperaturasCelsius);
console.log("Temperaturas en Fahrenheit:", temperaturasFahrenheit);