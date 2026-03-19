export function formatKes(amount: number) {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `KES ${safe.toLocaleString("en-KE")}`;
}

