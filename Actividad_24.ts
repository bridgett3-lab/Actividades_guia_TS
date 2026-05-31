// Reto 24: Clonación y Modificación de Objetos
interface Perfil {
  nombre: string;
  profesion: string;
  experiencia: number; // años
  habilidades: string[];
}

const perfilOriginal: Perfil = {
  nombre: "María López",
  profesion: "Desarrolladora Full Stack",
  experiencia: 6,
  habilidades: ["JavaScript", "TypeScript", "React", "Node.js"]
};

const perfilClonado: Perfil = {
  ...perfilOriginal,
  nombre: "Juliana Sánchez",
  experiencia: 3
};

console.log("Perfil original:", perfilOriginal);
console.log("Perfil clonado:", perfilClonado);
console.log("Claves del perfil original:", Object.keys(perfilOriginal));