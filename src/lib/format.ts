const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * Format an ISO date (`YYYY-MM-DD`) deterministically.
 *
 * Written by hand rather than via `Date` + locale so the output is identical
 * on the server and client — no hydration mismatch, no timezone drift.
 */
export function formatPostDate(iso: string): string {
  const [year, month, day] = iso.split("-").map((part) => Number(part));
  if (!year || !month || !day) return iso;
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
