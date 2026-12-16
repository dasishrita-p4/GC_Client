export const MAX_PRIME_INPUT = 1_000_000_000_000;
export const MAX_FACTOR_INPUT = 10_000_000;
export const MAX_HCF_INPUT = 1_000_000_000;
export const MAX_FIB_TERMS = 30;

export function parsePositiveInt(raw: string, max: number): number | null {
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < 1 || value > max) return null;
  return value;
}

export function smallestFactor(n: number): number {
  if (n % 2 === 0) return 2;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return i;
  }
  return n;
}

export function isPrime(n: number) {
  return n >= 2 && smallestFactor(n) === n;
}

export function primeFactors(n: number): { prime: number; power: number }[] {
  const result: { prime: number; power: number }[] = [];
  let rest = n;
  while (rest > 1) {
    const p = smallestFactor(rest);
    let power = 0;
    while (rest % p === 0) {
      rest /= p;
      power += 1;
    }
    result.push({ prime: p, power });
  }
  return result;
}

export function factors(n: number): number[] {
  const small: number[] = [];
  const large: number[] = [];
  for (let i = 1; i * i <= n; i += 1) {
    if (n % i === 0) {
      small.push(i);
      if (i !== n / i) large.unshift(n / i);
    }
  }
  return [...small, ...large];
}

export function multiples(n: number, count = 10): number[] {
  return Array.from({ length: count }, (_, i) => n * (i + 1));
}

export function gcd(a: number, b: number): number {
  let x = a;
  let y = b;
  while (y !== 0) [x, y] = [y, x % y];
  return x;
}

export function euclidSteps(a: number, b: number): { a: number; b: number; q: number; r: number }[] {
  const steps: { a: number; b: number; q: number; r: number }[] = [];
  let x = Math.max(a, b);
  let y = Math.min(a, b);
  while (y !== 0) {
    const r = x % y;
    steps.push({ a: x, b: y, q: Math.floor(x / y), r });
    x = y;
    y = r;
  }
  return steps;
}

export function lcm(a: number, b: number): number {
  return (a / gcd(a, b)) * b;
}

export function fibonacci(count: number): number[] {
  const terms: number[] = [];
  for (let i = 0; i < count; i += 1) {
    terms.push(i < 2 ? i : terms[i - 1] + terms[i - 2]);
  }
  return terms;
}

export function formatFactorisation(parts: { prime: number; power: number }[]) {
  const sup: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  return parts
    .map(({ prime, power }) => (power === 1 ? `${prime}` : `${prime}${String(power).replace(/\d/g, (d) => sup[d])}`))
    .join(" × ");
}
