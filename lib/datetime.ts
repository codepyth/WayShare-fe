/**
 * Dates and times are stored in UTC and always shown in UK time, so 09:00 reads
 * 09:00 across both clock changes. Server and browser format identically.
 */

const TIME_ZONE = "Europe/London";

// Spelled out: en-GB's short month for September is "Sept", the house style is "Sep".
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
] as const;

const dayParts = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  weekday: "short",
  day: "numeric",
  month: "numeric",
});

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** An ISO date or timestamp → "Sat 12 Sep", in UK time. */
export function formatDay(value: string | Date): string {
  const parts = dayParts.formatToParts(new Date(value));
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";
  const month = MONTHS[Number(part("month")) - 1] ?? "";
  // en-GB pads the day to "01" when the month is numeric; the house style is "1".
  const day = String(Number(part("day")));
  return `${part("weekday")} ${day} ${month}`;
}

/** An ISO timestamp → "08:30", 24-hour, in UK time. */
export function formatTime(value: string | Date): string {
  return timeFormat.format(new Date(value));
}
