// Reto 20: Productos por Vencer
interface Producto {
  nombre: string;
  dias_vencimiento: number;
  precio: number;
  descuento: number;
}

const productosLista: Producto[] = [
  { nombre: "Leche", dias_vencimiento: 5, precio: 1.2, descuento: 0 },
  { nombre: "Pan", dias_vencimiento: 12, precio: 0.9, descuento: 0 },
  { nombre: "Queso", dias_vencimiento: 45, precio: 3.5, descuento: 0 },
  { nombre: "Yogur", dias_vencimiento: 8, precio: 1.5, descuento: 0 },
  { nombre: "Mantequilla", dias_vencimiento: 60, precio: 2.8, descuento: 0 }
];

const hayPorVencer = productosLista.some(producto => producto.dias_vencimiento < 7);
const todosConVidaLarga = productosLista.every(producto => producto.dias_vencimiento > 30);

console.log("Hay productos con menos de 7 días para vencer?:", hayPorVencer);
console.log("Todos los productos tienen más de 30 días de vida?:", todosConVidaLarga);

export {};
