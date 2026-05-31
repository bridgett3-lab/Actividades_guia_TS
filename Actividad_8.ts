//Reto 8: Contador de palabras usando Map<string, number>
const frase = "Para ser un buen programador, es importante practicar mucho y aprender de los errores. La práctica hace al maestro, así que no te rindas y sigue programando todos los días.";
const contador: Map<string, number> = new Map();

const palabras = frase.split(" ");

for (const palabraRaw of palabras) {
  const palabra = palabraRaw.toLowerCase();
  const actual = contador.get(palabra) ?? 0;
  contador.set(palabra, actual + 1);
}

console.log("Frase:", frase);
console.log("Conteo de palabras:");
contador.forEach((veces, palabra) => {
  console.log(`${palabra}: ${veces}`);
});
export {};  