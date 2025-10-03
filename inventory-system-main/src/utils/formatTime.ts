export function formatTime(date: string | number) {
  const now = new Date(date);
  return now.toLocaleString("en-US", { hour: "numeric", minute: "numeric" });
}
