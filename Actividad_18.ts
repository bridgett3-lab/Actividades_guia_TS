// Reto 18: Inventario de Productos
interface Producto {
  nombre: string;
  bodega: "A" | "B" | "C";
  unidades: number;
  precio: number;
  descuento: number;
}

export const productos: Producto[] = [
  { nombre: "Lapicero", bodega: "A", unidades: 120, precio: 1.5, descuento: 0.1 },
  { nombre: "Cuaderno", bodega: "B", unidades: 80, precio: 2.5, descuento: 0.15 },
  { nombre: "Mochila", bodega: "A", unidades: 25, precio: 20.0, descuento: 0.2 },
  { nombre: "Resma de papel", bodega: "C", unidades: 40, precio: 5.0, descuento: 0.05 },
  { nombre: "Marcador", bodega: "B", unidades: 60, precio: 1.2, descuento: 0.1 },
  { nombre: "Carpeta", bodega: "C", unidades: 30, precio: 3.0, descuento: 0.1 }
];

const totalPorBodega = productos.reduce(
  (acumulador, producto) => {
    acumulador[producto.bodega] += producto.unidades;
    return acumulador;
  },
  { A: 0, B: 0, C: 0 }
);

console.log("Total de unidades por bodega:", totalPorBodega);