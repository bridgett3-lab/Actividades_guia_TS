// Reto 6: Descuentos en Productos
// 1. Definimos una estructura (interface) para nuestros productos
interface Producto {
    nombre: string;
    precio: number;
    descuento: number; // Expresado en porcentaje (ej: 25 para 25%)
    dias_vencimiento?: number;
}

// 2. Creamos el array con los productos de prueba
const productos: Producto[] = [
    { nombre: "Teclado Mecánico", precio: 100, descuento: 25, dias_vencimiento: 365 }, // > 20%
    { nombre: "Mouse Gamer", precio: 50, descuento: 15, dias_vencimiento: 365 },
    { nombre: "Monitor 4K", precio: 400, descuento: 30, dias_vencimiento: 365 },      // > 20%
    { nombre: "Auriculares", precio: 80, descuento: 10, dias_vencimiento: 365 },
    { nombre: "Silla Ergonómica", precio: 250, descuento: 40, dias_vencimiento: 365 }   // > 20%
];

// 3. Filtramos los productos con descuento mayor al 20%
const productosEnGranOferta = productos.filter(producto => producto.descuento > 20);

console.log("--- Productos con más del 20% de descuento --- \n");

// 4. Recorremos los productos filtrados, calculamos su precio final y los mostramos formateados
productosEnGranOferta.forEach(producto => {
    // Cálculo: Precio * (1 - (descuento / 100))
    const precioFinal = producto.precio * (1 - producto.descuento / 100);
    
    // Mostramos la información formateada de manera legible
    console.log(`🛍️  ${producto.nombre.toUpperCase()}`);
    console.log(`   • Precio original: $${producto.precio.toFixed(2)}`);
    console.log(`   • Descuento: ${producto.descuento}%`);
    console.log(`   • Precio final con oferta: $${precioFinal.toFixed(2)}`);
    console.log("-".repeat(40));
});

export {};
