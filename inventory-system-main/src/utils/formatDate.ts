export function formatDate(date: string) {
  const now = new Date(date);
  return now
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .replace(",", "");
}
