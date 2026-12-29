/**
 * Money is integer pence in data and `£14.00` on screen. Never a float in data:
 * these helpers convert without floating-point arithmetic.
 */

/** 1400 → "£14.00", 123456 → "£1,234.56". */
export function formatPence(pence: number): string {
  const sign = pence < 0 ? "-" : "";
  const abs = Math.abs(Math.trunc(pence));
  const pounds = Math.floor(abs / 100).toLocaleString("en-GB");
  const rest = String(abs % 100).padStart(2, "0");
  return `${sign}£${pounds}.${rest}`;
}

/** Whole pounds with up to two decimals; "£" and thousands commas are allowed. */
const POUNDS_PATTERN = /^(\d+)(?:\.(\d{0,2}))?$/;

/**
 * What someone typed in a money input → integer pence, or `null` if it is not an
 * amount. "14" → 1400, "14.5" → 1450, "£1,234.56" → 123456, "14.555" → null.
 */
export function poundsToPence(text: string): number | null {
  const match = POUNDS_PATTERN.exec(text.trim().replace(/^£/, "").replaceAll(",", ""));
  const whole = match?.[1];
  if (whole === undefined) return null;
  const fraction = (match?.[2] ?? "").padEnd(2, "0");
  const pence = Number(whole) * 100 + Number(fraction);
  return Number.isSafeInteger(pence) ? pence : null;
}
