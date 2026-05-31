// Reto 1: Carrito de Compras
// 1. Crea un array de strings vacío llamado carrito
let carrito: string[] = [];

// 2. Agrega tres productos con push
carrito.push("Manzana", "Plátano", "Naranja");
console.log("Después de usar push:", carrito); 
// Resultado esperado: ['Manzana', 'Plátano', 'Naranja']

// 3. Agrega uno al inicio con unshift
carrito.unshift("Fresa");
console.log("Después de usar unshift:", carrito); 
// Resultado esperado: ['Fresa', 'Manzana', 'Plátano', 'Naranja']

// 4. Quita el último con pop
let productoEliminado = carrito.pop();
console.log(`Se eliminó el producto: ${productoEliminado}`);
console.log("Después de usar pop:", carrito); 
// Resultado esperado: ['Fresa', 'Manzana', 'Plátano']

// 5. Verifica con includes si un producto está
let buscarProducto = "Manzana";
let existeProducto = carrito.includes(buscarProducto);
console.log(`¿El producto "${buscarProducto}" está en el carrito?: ${existeProducto}`); 
// Resultado esperado: true o false (en este caso, true)

// 6. Finalmente muestra el total de productos
console.log(`Total de productos en el carrito: ${carrito.length}`); 
// Resultado esperado: 3