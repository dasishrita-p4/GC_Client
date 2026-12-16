export type AngleMode = "deg" | "rad";

export type CalcErrorCode =
  | "empty"
  | "syntax"
  | "divideByZero"
  | "negativeRoot"
  | "tanUndefined"
  | "logDomain"
  | "tooLarge";

export class CalcError extends Error {
  code: CalcErrorCode;

  constructor(code: CalcErrorCode) {
    super(code);
    this.code = code;
  }
}

type Token =
  | { type: "num"; value: number }
  | { type: "op"; value: "+" | "-" | "*" | "/" | "^" | "%" }
  | { type: "lparen" }
  | { type: "rparen" }
  | { type: "func"; value: FuncName }
  | { type: "const"; value: number };

type FuncName = "sin" | "cos" | "tan" | "sqrt" | "log" | "ln";

const FUNCS: FuncName[] = ["sqrt", "sin", "cos", "tan", "log", "ln"];

function tokenize(input: string): Token[] {
  const source = input
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/√/g, "sqrt")
    .replace(/\s+/g, "")
    .toLowerCase();

  const tokens: Token[] = [];
  let i = 0;
  while (i < source.length) {
    const ch = source[i];

    if (/[0-9.]/.test(ch)) {
      let j = i;
      while (j < source.length && /[0-9.]/.test(source[j])) j += 1;
      const text = source.slice(i, j);
      if ((text.match(/\./g) ?? []).length > 1 || text === ".") throw new CalcError("syntax");
      tokens.push({ type: "num", value: Number(text) });
      i = j;
      continue;
    }

    if ("+-*/^%".includes(ch)) {
      tokens.push({ type: "op", value: ch as "+" | "-" | "*" | "/" | "^" | "%" });
      i += 1;
      continue;
    }
    if (ch === "(") {
      tokens.push({ type: "lparen" });
      i += 1;
      continue;
    }
    if (ch === ")") {
      tokens.push({ type: "rparen" });
      i += 1;
      continue;
    }
    if (ch === "π") {
      tokens.push({ type: "const", value: Math.PI });
      i += 1;
      continue;
    }
    if (source.startsWith("pi", i)) {
      tokens.push({ type: "const", value: Math.PI });
      i += 2;
      continue;
    }

    const func = FUNCS.find((name) => source.startsWith(name, i));
    if (func) {
      tokens.push({ type: "func", value: func });
      i += func.length;
      continue;
    }

    if (ch === "e") {
      tokens.push({ type: "const", value: Math.E });
      i += 1;
      continue;
    }

    throw new CalcError("syntax");
  }
  return tokens;
}

class Parser {
  private tokens: Token[];
  private pos = 0;
  private mode: AngleMode;

  constructor(tokens: Token[], mode: AngleMode) {
    this.tokens = tokens;
    this.mode = mode;
  }

  parse(): number {
    if (this.tokens.length === 0) throw new CalcError("empty");
    const value = this.expression();
    if (this.pos < this.tokens.length) throw new CalcError("syntax");
    return value;
  }

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private isOp(value: string) {
    const token = this.peek();
    return token?.type === "op" && token.value === value;
  }

  private startsOperand() {
    const token = this.peek();
    return token !== undefined && (token.type === "num" || token.type === "const" || token.type === "func" || token.type === "lparen");
  }

  private expression(): number {
    let value = this.term();
    while (this.isOp("+") || this.isOp("-")) {
      const op = (this.tokens[this.pos++] as { value: string }).value;
      const right = this.term();
      value = op === "+" ? value + right : value - right;
    }
    return value;
  }

  private term(): number {
    let value = this.unary();
    for (;;) {
      if (this.isOp("*") || this.isOp("/")) {
        const op = (this.tokens[this.pos++] as { value: string }).value;
        const right = this.unary();
        if (op === "/") {
          if (right === 0) throw new CalcError("divideByZero");
          value /= right;
        } else {
          value *= right;
        }
      } else if (this.startsOperand()) {
        value *= this.unary();
      } else {
        return value;
      }
    }
  }

  private unary(): number {
    if (this.isOp("-")) {
      this.pos += 1;
      return -this.unary();
    }
    if (this.isOp("+")) {
      this.pos += 1;
      return this.unary();
    }
    return this.power();
  }

  private power(): number {
    const base = this.postfix();
    if (this.isOp("^")) {
      this.pos += 1;
      const exponent = this.unary();
      return base ** exponent;
    }
    return base;
  }

  private postfix(): number {
    let value = this.primary();
    while (this.isOp("%")) {
      this.pos += 1;
      value /= 100;
    }
    return value;
  }

  private primary(): number {
    const token = this.tokens[this.pos++];
    if (!token) throw new CalcError("syntax");

    if (token.type === "num" || token.type === "const") return token.value;

    if (token.type === "lparen") {
      const value = this.expression();
      if (this.peek()?.type !== "rparen") throw new CalcError("syntax");
      this.pos += 1;
      return value;
    }

    if (token.type === "func") {
      const arg = this.postfixOperand();
      return this.applyFunc(token.value, arg);
    }

    throw new CalcError("syntax");
  }

  private postfixOperand(): number {
    return this.power();
  }

  private toRadians(value: number) {
    return this.mode === "deg" ? (value * Math.PI) / 180 : value;
  }

  private applyFunc(name: FuncName, arg: number): number {
    switch (name) {
      case "sqrt":
        if (arg < 0) throw new CalcError("negativeRoot");
        return Math.sqrt(arg);
      case "sin":
        return Math.sin(this.toRadians(arg));
      case "cos":
        return Math.cos(this.toRadians(arg));
      case "tan": {
        const rad = this.toRadians(arg);
        if (Math.abs(Math.cos(rad)) < 1e-12) throw new CalcError("tanUndefined");
        return Math.tan(rad);
      }
      case "log":
        if (arg <= 0) throw new CalcError("logDomain");
        return Math.log10(arg);
      case "ln":
        if (arg <= 0) throw new CalcError("logDomain");
        return Math.log(arg);
    }
  }
}

export function evaluate(input: string, mode: AngleMode): number {
  const value = new Parser(tokenize(input), mode).parse();
  if (Number.isNaN(value)) throw new CalcError("syntax");
  if (!Number.isFinite(value) || Math.abs(value) > 1e15) throw new CalcError("tooLarge");
  return Math.abs(value) < 1e-12 ? 0 : value;
}

export function formatNumber(value: number) {
  if (Number.isInteger(value)) return value.toString();
  return Number(value.toPrecision(10)).toString();
}
