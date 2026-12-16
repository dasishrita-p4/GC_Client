export function fmt(value: number, digits = 2) {
  const rounded = Number(value.toFixed(digits));
  const clean = Object.is(rounded, -0) ? 0 : rounded;
  return clean < 0 ? `−${Math.abs(clean)}` : `${clean}`;
}

export function polynomial(terms: { coef: number; symbol: string }[]) {
  const parts: string[] = [];
  for (const { coef, symbol } of terms) {
    if (coef === 0) continue;
    const abs = Math.abs(coef);
    const body = symbol && abs === 1 ? symbol : `${Number(abs.toFixed(2))}${symbol}`;
    if (parts.length === 0) parts.push(coef < 0 ? `−${body}` : body);
    else parts.push(coef < 0 ? `− ${body}` : `+ ${body}`);
  }
  return parts.length ? parts.join(" ") : "0";
}
