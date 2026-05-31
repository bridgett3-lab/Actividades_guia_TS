// Reto 23: Biblioteca de Libros
type Libro = {
  readonly isbn: string;
  titulo: string;
  autor: string;
  paginas: number;
  anio: number;
  generos?: string[];
};

const libro1: Libro = {
  isbn: "978-1234567890",
  titulo: "Aprendiendo TypeScript",
  autor: "Ana Pérez",
  paginas: 280,
  anio: 2022
};

const libro2: Libro = {
  isbn: "978-0987654321",
  titulo: "Algoritmos para todos",
  autor: "Luis Gómez",
  paginas: 340,
  anio: 2021,
  generos: ["Programación"]
};

// Modificar el año del primer libro
libro1.anio = 2023;

// Agregar un género al segundo libro
libro2.generos?.push("Educación");

console.log("Libro 1:", libro1);
console.log("Libro 2:", libro2);

export {};
