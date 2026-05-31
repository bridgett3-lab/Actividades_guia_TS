// Reto 16: Prioridad de Eventos
interface Evento {
  descripcion: string;
  prioridad: "alta" | "media" | "baja";
}

const eventos: Evento[] = [
  { descripcion: "Respaldo de base de datos", prioridad: "alta" },
  { descripcion: "Actualización del sitio web", prioridad: "media" },
  { descripcion: "Revisión de documentación", prioridad: "baja" },
  { descripcion: "Atención a un incidente", prioridad: "alta" },
  { descripcion: "Reunión de seguimiento", prioridad: "media" }
];

const emojiPorPrioridad: Record<Evento["prioridad"], string> = {
  alta: "🔴",
  media: "🟡",
  baja: "🟢"
};

eventos.forEach(evento => {
  const emoji = emojiPorPrioridad[evento.prioridad];
  console.log(`${emoji} ${evento.descripcion}`);
});