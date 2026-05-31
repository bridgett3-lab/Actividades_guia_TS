// Reto 19: Validación de Contraseñas   
const contrasenas: string[] = [
  "segura123",
  "miClaveSegura",
  "admin12345",
  "password1",
  "usuario2024"
];

const todasValidas = contrasenas.every(contrasena => contrasena.length >= 8);
const algunaAdmin = contrasenas.some(contrasena => contrasena.toLowerCase().includes("admin"));

console.log("Todas tienen al menos 8 caracteres?:", todasValidas);
console.log("Alguna contiene 'admin'?:", algunaAdmin);