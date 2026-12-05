// محرك صيغ مصغّر: IF, IFS, AND, OR, NOT, SWITCH + مقارنات Excel (النص أكبر من الرقم).
export type Err = { err: string };
export type Val = number | string | boolean | Err | null;
export const isErr = (v: Val): v is Err => typeof v === 'object' && v !== null && 'err' in v;
const E = (e: string): Err => ({ err: e });
type Tok = { t: 'num' | 'str' | 'ref' | 'id' | 'op' | 'p'; v: string };

function lex(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === ' ') { i++; continue; }
    if (ch === '"') {
      let j = i + 1;
      let s = '';
      while (j < src.length && src[j] !== '"') s += src[j++];
      out.push({ t: 'str', v: s });
      i = j + 1;
      continue;
    }
    const m = /^\d+(\.\d+)?/.exec(src.slice(i));
    if (m) { out.push({ t: 'num', v: m[0] }); i += m[0].length; continue; }
    const r = /^[A-Za-z]+\d+(?![A-Za-z(])/.exec(src.slice(i));
    if (r) { out.push({ t: 'ref', v: r[0].toUpperCase() }); i += r[0].length; continue; }
    const id = /^[A-Za-z\u0600-\u06FF_][A-Za-z0-9\u0600-\u06FF_.]*/.exec(src.slice(i));
    if (id) { out.push({ t: 'id', v: id[0] }); i += id[0].length; continue; }
    const two = src.slice(i, i + 2);
    if (two === '>=' || two === '<=' || two === '<>') { out.push({ t: 'op', v: two }); i += 2; continue; }
    if ('+-*/&=<>'.includes(ch)) { out.push({ t: 'op', v: ch }); i++; continue; }
    if ('(),'.includes(ch)) { out.push({ t: 'p', v: ch }); i++; continue; }
    throw new Error('lex');
  }
  return out;
}

type Node =
  | { k: 'lit'; v: Val }
  | { k: 'ref'; v: string }
  | { k: 'name'; v: string }
  | { k: 'bin'; op: string; a: Node; b: Node }
  | { k: 'neg'; a: Node }
  | { k: 'call'; fn: string; args: Node[] };

function parse(toks: Tok[]): Node {
  let p = 0;
  const peek = () => toks[p];
  const eat = () => toks[p++];
  const prec: Record<string, number> = { '=': 1, '<>': 1, '<': 1, '>': 1, '<=': 1, '>=': 1, '&': 2, '+': 3, '-': 3, '*': 4, '/': 4 };
  function expr(min: number): Node {
    let a = unary();
    for (;;) {
      const t = peek();
      if (!t || t.t !== 'op' || prec[t.v] < min) break;
      eat();
      const b = expr(prec[t.v] + 1);
      a = { k: 'bin', op: t.v, a, b };
    }
    return a;
  }
  function unary(): Node {
    const t = peek();
    if (t && t.t === 'op' && t.v === '-') { eat(); return { k: 'neg', a: unary() }; }
    return atom();
  }
  function atom(): Node {
    const t = eat();
    if (!t) throw new Error('eof');
    if (t.t === 'num') return { k: 'lit', v: parseFloat(t.v) };
    if (t.t === 'str') return { k: 'lit', v: t.v };
    if (t.t === 'ref') return { k: 'ref', v: t.v };
    if (t.t === 'p' && t.v === '(') { const e = expr(1); eat(); return e; }
    if (t.t === 'id') {
      const nx = peek();
      if (nx && nx.t === 'p' && nx.v === '(') {
        eat();
        const args: Node[] = [];
        if (peek() && !(peek().t === 'p' && peek().v === ')')) {
          for (;;) {
            args.push(expr(1));
            const s = eat();
            if (!s) break;
            if (s.t === 'p' && s.v === ')') break;
            if (!(s.t === 'p' && s.v === ',')) throw new Error('sep');
          }
        } else eat();
        return { k: 'call', fn: t.v.toUpperCase(), args };
      }
      const u = t.v.toUpperCase();
      if (u === 'TRUE') return { k: 'lit', v: true };
      if (u === 'FALSE') return { k: 'lit', v: false };
      return { k: 'name', v: t.v };
    }
    throw new Error('atom');
  }
  const n = expr(1);
  // رموز زائدة (مثل مسافة بين اسمين) = تقاطع أسماء => #NAME? في Excel
  if (p < toks.length) return { k: 'name', v: 'intersect' };
  return n;
}

const rank = (v: Val) => (typeof v === 'number' ? 1 : typeof v === 'string' ? 2 : 3);
function cmp(a: Val, b: Val): number {
  const x = a === null ? (typeof b === 'string' ? '' : 0) : a;
  const y = b === null ? (typeof a === 'string' ? '' : 0) : b;
  const rx = rank(x), ry = rank(y);
  if (rx !== ry) return rx < ry ? -1 : 1; // النص > الرقم في Excel دائمًا
  if (typeof x === 'string' && typeof y === 'string') { const l = x.toLowerCase(), r = y.toLowerCase(); return l < r ? -1 : l > r ? 1 : 0; }
  const nx = Number(x), ny = Number(y);
  return nx < ny ? -1 : nx > ny ? 1 : 0;
}
const eq = (a: Val, b: Val) => cmp(a, b) === 0;

export function evaluate(formula: string, get: (ref: string) => Val): Val {
  let tree: Node;
  try { tree = parse(lex(formula.replace(/^=/, ''))); } catch { return E('#NAME?'); }
  const ev = (n: Node): Val => {
    switch (n.k) {
      case 'lit': return n.v;
      case 'ref': return get(n.v);
      case 'name': return E('#NAME?');
      case 'neg': { const v = ev(n.a); return isErr(v) ? v : -Number(v); }
      case 'bin': {
        const a = ev(n.a); if (isErr(a)) return a;
        const b = ev(n.b); if (isErr(b)) return b;
        switch (n.op) {
          case '=': return eq(a, b);
          case '<>': return !eq(a, b);
          case '<': return cmp(a, b) < 0;
          case '>': return cmp(a, b) > 0;
          case '<=': return cmp(a, b) <= 0;
          case '>=': return cmp(a, b) >= 0;
          case '&': return String(a ?? '') + String(b ?? '');
          case '+': return Number(a) + Number(b);
          case '-': return Number(a) - Number(b);
          case '*': return Number(a) * Number(b);
          default: return Number(b) === 0 ? E('#DIV/0!') : Number(a) / Number(b);
        }
      }
      case 'call': {
        const A = n.args;
        const bool = (v: Val): boolean | Err => (isErr(v) ? v : typeof v === 'boolean' ? v : typeof v === 'number' ? v !== 0 : E('#VALUE!'));
        switch (n.fn) {
          case 'IF': {
            const c = bool(ev(A[0])); if (isErr(c)) return c;
            if (c) return A[1] ? ev(A[1]) : true;
            return A[2] ? ev(A[2]) : false;
          }
          case 'IFS': {
            for (let i = 0; i + 1 < A.length; i += 2) {
              const c = bool(ev(A[i])); if (isErr(c)) return c;
              if (c) return ev(A[i + 1]);
            }
            return E('#N/A');
          }
          case 'AND': case 'OR': {
            let acc = n.fn === 'AND';
            for (const a of A) { const c = bool(ev(a)); if (isErr(c)) return c; acc = n.fn === 'AND' ? acc && c : acc || c; }
            return acc;
          }
          case 'NOT': { const c = bool(ev(A[0])); return isErr(c) ? c : !c; }
          case 'SWITCH': {
            const x = ev(A[0]); if (isErr(x)) return x;
            let i = 1;
            for (; i + 1 < A.length; i += 2) { const k = ev(A[i]); if (isErr(k)) return k; if (eq(x, k)) return ev(A[i + 1]); }
            return i < A.length ? ev(A[i]) : E('#N/A');
          }
          default: return E('#NAME?');
        }
      }
    }
  };
  return ev(tree);
}
