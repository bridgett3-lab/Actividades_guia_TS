// Reto 26: Estadisticas de Ventas
interface Venta {
  id: number;
  vendedor: string;
  monto: number;
  region: "Norte" | "Sur" | "Centro";
}

const ventas: Venta[] = [
  { id: 1, vendedor: "Ana", monto: 5000, region: "Norte" },
  { id: 2, vendedor: "Luis", monto: 3200, region: "Sur" },
  { id: 3, vendedor: "Ana", monto: 4500, region: "Centro" },
  { id: 4, vendedor: "María", monto: 6800, region: "Norte" },
  { id: 5, vendedor: "Carlos", monto: 2900, region: "Sur" },
  { id: 6, vendedor: "Luis", monto: 4100, region: "Centro" }
];

// Encontrar la venta de mayor monto
const ventaMayor = ventas.reduce((max, venta) => venta.monto > max.monto ? venta : max);

// Calcular total por región
const totalPorRegion = ventas.reduce(
  (acumulador, venta) => {
    acumulador[venta.region] += venta.monto;
    return acumulador;
  },
  { Norte: 0, Sur: 0, Centro: 0 }
);

// Vendedores únicos
const vendedoresUnicos = [...new Set(ventas.map(venta => venta.vendedor))];

console.log("Venta de mayor monto:", ventaMayor);
console.log("Total por región:", totalPorRegion);
console.log("Vendedores únicos:", vendedoresUnicos);