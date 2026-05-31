// Reto 4: Contador de Palabras con Map
// 1. Definimos una frase de prueba
const frase: string = "Quien parte y reparte se queda con la mejor parte";
console.log(`Frase original: "${frase}"\n`);

// 2. Creamos el Map<string, number> para almacenar las frecuencias
const contadorPalabras = new Map<string, number>();

// 3. Pasamos la frase a minúsculas (para que "TypeScript" y "typescript" cuenten igual)
// y separamos por espacios usando .split(" ")
const palabras: string[] = frase.toLowerCase().split(" ");

// 4. Recorremos el array de palabras e incrementamos su valor en el Map
for (const palabra of palabras) {
    // Si la palabra ya está en el Map, sumamos 1 a su valor actual
    if (contadorPalabras.has(palabra)) {
        const cantidadActual = contadorPalabras.get(palabra)!; // El '!' le dice a TS que estamos seguros que no es undefined
        contadorPalabras.set(palabra, cantidadActual + 1);
    } else {
        // Si es la primera vez que vemos la palabra, la inicializamos en 1
        contadorPalabras.set(palabra, 1);
    }
}

// 5. Mostramos el Map completo con cada palabra y su frecuencia
console.log("--- Frecuencia de palabras ---");
contadorPalabras.forEach((frecuencia, palabra) => {
    console.log(`• "${palabra}": aparece ${frecuencia} ${frecuencia === 1 ? 'vez' : 'veces'}`);
});