import { cacheLife } from "next/cache";

/**
 * Today's date in Bali (WITA, UTC+8), cached for a day. Used for the copyright
 * year and to mark which moon days and course dates are still ahead, without
 * making pages dynamic.
 */
export async function getBaliToday() {
  "use cache";
  cacheLife("days");
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Makassar",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  return { iso: parts, year: Number(parts.slice(0, 4)) };
}
