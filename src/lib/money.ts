export const DATABASE_INTEGER_MAX = 2_147_483_647;

export function parseDopMinor(amount: string): number {
  const match = /^(0|[1-9]\d{0,7})(?:\.(\d{1,2}))?$/.exec(amount);
  if (!match || amount !== amount.trim()) {
    throw new RangeError("Introduce un monto DOP con un máximo de dos decimales.");
  }

  const whole = Number(match[1]);
  const fractional = Number((match[2] ?? "").padEnd(2, "0"));
  const minor = whole * 100 + fractional;
  if (minor > DATABASE_INTEGER_MAX) {
    throw new RangeError("El monto DOP supera el límite admitido.");
  }

  return minor;
}
