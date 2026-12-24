// Terminal text: wide characters, colours, wrapping, and Markdown answers drawn to be read.
const RESET = "\x1b[0m";
const rgb = (hex, layer = 38) => `\x1b[${layer};2;${parseInt(hex.slice(0, 2), 16)};${parseInt(hex.slice(2, 4), 16)};${parseInt(hex.slice(4, 6), 16)}m`;
export const color = {
  text: rgb("e6e8ec"), soft: rgb("a9b0bb"), dim: rgb("6d7582"), line: rgb("3a404a"),
  accent: rgb("7aa9ff"), work: rgb("f0b84a"), good: rgb("6fcf97"), code: rgb("e0a878"), bold: "\x1b[1m", chosen: rgb("222a38", 48),
};
const LIGHT = { text: "1d1f23", soft: "4a5160", dim: "757d8a", line: "c5cbd4", accent: "1f5fbf", work: "a86500", good: "1d7a46", code: "a04a1a" };
export function useLightColours() { for (const [name, hex] of Object.entries(LIGHT)) color[name] = rgb(hex); color.chosen = rgb("e2eaf8", 48); }
export const paint = (style, text) => text ? style + text + RESET : "";

const WIDE = /[\u1100-\u115f\u2e80-\u303e\u3041-\u33ff\u3400-\u4dbf\u4e00-\u9fff\ua000-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff00-\uff60\uffe0-\uffe6]|[\u{1f300}-\u{1faff}\u{20000}-\u{3fffd}]/u;
const ZERO = /[\u0300-\u036f\u200b-\u200f\ufe00-\ufe0f\u{e0100}-\u{e01ef}]/u;
const charWidth = (c) => ZERO.test(c) ? 0 : WIDE.test(c) ? 2 : 1;
const bare = (s) => s.replace(/\x1b\[[0-9;]*m/g, "");
export const width = (s) => { let n = 0; for (const c of bare(s)) n += charWidth(c); return n; };

/** Cut to w with "…", or pad to w. Colour codes take no width. */
export function fit(s, w) {
  if (w <= 0) return "";
  const all = width(s);
  if (all <= w) return s + " ".repeat(w - all);
  let out = "", n = 0;
  for (const part of s.split(/(\x1b\[[0-9;]*m)/)) {
    if (part.startsWith("\x1b[")) { out += part; continue; }
    for (const c of part) {
      const cw = charWidth(c);
      if (n + cw > w - 1) return out + "…" + RESET + " ".repeat(w - n - 1);
      out += c; n += cw;
    }
  }
  return out;
}

/** Wrap [text, colour] runs to w, at a space when there is one. */
export function wrapRuns(runs, w) {
  const chars = [];
  for (const [text, style] of runs) for (const c of text) chars.push([c, style, charWidth(c)]);
  const lines = [];
  let from = 0;
  while (from < chars.length) {
    let n = 0, to = from, space = -1;
    while (to < chars.length && n + chars[to][2] <= w) { if (chars[to][0] === " ") space = to; n += chars[to][2]; to += 1; }
    if (to === from) to = from + 1;
    if (to < chars.length && chars[to][0] !== " " && space > from) to = space;
    let line = "", now = null;
    for (const [c, style] of chars.slice(from, to)) {
      if (style !== now) { line += (now === null ? "" : RESET) + style; now = style; }
      line += c;
    }
    lines.push(line + RESET);
    from = to;
    while (from < chars.length && chars[from][0] === " ") from += 1;
  }
  return lines.length ? lines : [""];
}
export const wrap = (text, w, style = "") => text.split("\n").flatMap((l) => wrapRuns([[l, style]], w));

/** Bold, code and links as coloured runs. */
function inline(text, base) {
  const runs = [];
  let last = 0;
  for (const m of text.matchAll(/\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\((https?:[^)]+)\)/g)) {
    if (m.index > last) runs.push([text.slice(last, m.index), base]);
    if (m[1]) runs.push(...inline(m[1], base).map(([t, s]) => [t, s === base ? color.text + color.bold : s]));
    else runs.push(m[2] ? [m[2], color.code] : [m[3], color.accent]);
    last = m.index + m[0].length;
  }
  if (last < text.length) runs.push([text.slice(last), base]);
  return runs;
}
export { firstWords } from "./words.mjs";

function tableLines(rows, w) {
  const count = Math.max(...rows.map((r) => r.length));
  const natural = Array.from({ length: count }, (_, i) => Math.max(3, ...rows.map((r) => width((r[i] || "").replace(/\*\*|`/g, "")))));
  const room = w - 3 * (count - 1);
  const sizes = natural.slice();
  while (sizes.reduce((a, b) => a + b, 0) > room) { const i = sizes.indexOf(Math.max(...sizes)); if (sizes[i] <= 6) break; sizes[i] -= 1; }
  const out = [];
  rows.forEach((row, r) => {
    const cells = sizes.map((size, i) => wrapRuns(inline(row[i] || "", r ? color.soft : color.text + color.bold), size));
    for (let y = 0; y < Math.max(...cells.map((c) => c.length)); y += 1) out.push(cells.map((c, i) => fit(c[y] || "", sizes[i])).join(paint(color.line, " │ ")));
    out.push(paint(color.line, sizes.map((size) => "─".repeat(size)).join("─┼─")));
  });
  out.pop();
  return out;
}

export function markdown(text, w) {
  const out = [], lines = text.split("\n");
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      for (i += 1; i < lines.length && !/^\s*```/.test(lines[i]); i += 1) out.push(...wrap(lines[i].replace(/\t/g, "  "), w - 2, color.code).map((l) => paint(color.line, "▏ ") + l));
      continue;
    }
    if (/^\s*\|.*\|\s*$/.test(line)) {
      const rows = [];
      for (; i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i]); i += 1) if (!/^[\s|:-]+$/.test(lines[i])) rows.push(lines[i].trim().slice(1, -1).split("|").map((c) => c.trim()));
      i -= 1;
      out.push(...tableLines(rows, w));
      continue;
    }
    const head = line.match(/^#{1,6}\s+(.*)/);
    if (head) { if (out.length && bare(out.at(-1)).trim()) out.push(""); out.push(...wrapRuns(inline(head[1], color.accent + color.bold), w)); continue; }
    const item = line.match(/^(\s*)([-*]|\d+\.)\s+(.*)/);
    if (item) {
      const mark = " ".repeat(Math.min(item[1].length, 6)) + (/\d/.test(item[2]) ? item[2] : "•") + " ", pad = width(mark);
      wrapRuns(inline(item[3], color.soft), w - pad).forEach((l, n) => out.push((n ? " ".repeat(pad) : paint(color.dim, mark)) + l));
      continue;
    }
    if (!line.trim()) { if (out.length && bare(out.at(-1)).trim()) out.push(""); continue; }
    out.push(...wrapRuns(inline(line, color.soft), w));
  }
  return out;
}
