// Converte "2026-12-19T10:00:00Z" em "19 de dezembro de 2026"
export default function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
