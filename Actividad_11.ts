//Reto 11: Productos en Oferta
interface Producto {
  nombre: string;
  precio: number;
  descuento: number; // porcentaje
}

const productos: Producto[] = [
  { nombre: "Camiseta", precio: 30, descuento: 10 },
  { nombre: "Zapatos", precio: 80, descuento: 25 },
  { nombre: "Pantalón", precio: 60, descuento: 20 },
  { nombre: "Chaqueta", precio: 120, descuento: 30 },
  { nombre: "Gorra", precio: 15, descuento: 22 }
];

const productosEnOferta = productos.filter(producto => producto.descuento > 20);

console.log("Productos en oferta (>20% de descuento):");
for (const producto of productosEnOferta) {
  const precioFinal = producto.precio * (1 - producto.descuento / 100);
  console.log(`${producto.nombre}: $${precioFinal.toFixed(2)} (descuento ${producto.descuento}%)`);
}
export {};