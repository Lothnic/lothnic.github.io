/** "2026-08-15" becomes "15 Aug 2026". Read as UTC, so it is the same day everywhere. */
export function readableDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
