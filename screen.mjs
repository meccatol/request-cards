#!/usr/bin/env node
// The screen. Three views: cards, split (list and answer) and narrow (a thin side pane).
//   node screen.mjs                                             the latest conversation of this folder, in any terminal
//   node screen.mjs --pane w1:p2 [--view cards|split|narrow]   the conversation in a Herdr pane
//   node screen.mjs --same-tab                                  the agent in the same Herdr app tab
//   node screen.mjs --session <id> | --file <transcript>        any conversation, in any terminal
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { Conversation, conversationsIn, progressOf, sessionOfPane, sessionOfSameTab, transcriptFile } from "./conversation.mjs";
import { ago, duration, say } from "./languages.mjs";
import { color as C, firstWords, fit, markdown, paint, useLightColours, width, wrap } from "./text.mjs";

const option = (name) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : ""; };
const pane = option("pane") || process.env.REQUEST_CARDS_PANE || "";
const sameTab = process.argv.includes("--same-tab") && !!process.env.HC_TERMINAL_ID;
const VIEWS = ["cards", "split", "narrow"];
const REMEMBERED = path.join(os.homedir(), ".config/request-cards/view"); // the view picked with v, for next time
const remembered = () => { try { const v = fs.readFileSync(REMEMBERED, "utf8").trim(); return VIEWS.includes(v) ? v : ""; } catch { return ""; } };
const state = { view: VIEWS.includes(option("view")) ? option("view") : remembered() || "cards", chosen: -1, open: new Set(), top: 0, stick: true, answerTop: 0, side: "list", find: null, typing: false, note: "" };
const byFolder = !pane && !sameTab && !option("session") && !option("file");
let talk = null, session = null, sessionId = "", hits = [];

function nextConversation() {
  const files = conversationsIn(process.cwd()), i = files.indexOf(talk?.file);
  if (files.length && files[(i + 1) % files.length] !== talk?.file) { talk = new Conversation(files[(i + 1) % files.length]); state.chosen = -1; state.open.clear(); state.stick = true; state.answerTop = 0; talk.update(); }
}

function follow() {
  if (byFolder) { if (!talk) nextConversation(); return; }
  const found = pane ? sessionOfPane(pane) : sameTab ? sessionOfSameTab() : null;
  if (found) session = found;
  const id = found?.sessionId || option("session") || option("file") || sessionId;
  if (!id || id === sessionId) return;
  const file = id === option("file") ? id : transcriptFile(id);
  if (!file) return;
  sessionId = id; talk = new Conversation(file); state.chosen = -1; state.open.clear(); state.stick = true;
}

const working = () => session?.file || session?.live ? session.status === "busy" : talk && !talk.turns.at(-1)?.done && Date.now() - fs.statSync(talk.file).mtimeMs < 120000;
const long = duration;
const clock = (at) => { const d = new Date(at); return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
const shown = () => { const all = talk?.turns || []; const q = state.find?.toLowerCase(); return q ? all.filter((t) => (t.prompt + "\n" + t.answer).toLowerCase().includes(q)) : all; };
const running = (turn) => turn === talk.turns.at(-1) && working();
const short = (lines, max, w) => lines.length <= max ? lines : [...lines.slice(0, max - 1), width(lines[max - 1]) + 2 <= w ? lines[max - 1] + paint(C.dim, " …") : fit(lines[max - 1] + "   ", w)];
const oneLine = (text) => text.replace(/\s*\n\s*/g, "  ").trim();

function bar(done, total, w) { const n = total ? Math.round(w * Math.min(1, done / total)) : 0; return paint(C.work, "━".repeat(n)) + paint(C.line, "━".repeat(w - n)); }

/** What Claude is doing now, with a bar when a progress file reports how far a long job is. */
function nowLines(turn, w) {
  const out = [], p = progressOf(session?.cwd || talk.folder);
  if (p?.total) {
    const label = `${p.done}/${p.total}` + (p.left ? `  ${say("left", p.left)}` : "");
    const size = Math.max(6, w - width(label) - 2);
    out.push(bar(p.done, p.total, size) + "  " + paint(C.work + C.bold, label));
    if (p.more[0]) out.push(fit(paint(C.soft, p.more[0]), w));
  } else if (p) out.push(...short(wrap(p.first, w, C.soft), 2, w));
  out.push(fit(paint(C.dim, turn.doing || say("thinking")), w));
  return out;
}

function meta(turn) {
  const on = running(turn);
  const dot = on ? paint(C.work, "◐") : paint(turn.answer ? C.accent : C.dim, "●");
  return `${dot} ${paint(on ? C.work : C.soft, long((on ? Date.now() : turn.lastAt) - turn.at))}` + (turn.tools ? paint(C.dim, `   ${say("tools", turn.tools)}`) : "");
}
const pairEnds = (left, right, w) => fit(left, w - width(right) - 1) + " " + right;

function cardLines(turn, index, w) {
  const on = running(turn), chosen = index === state.chosen, open = state.open.has(turn.number), inner = w - 4;
  const edge = on ? C.work : chosen ? C.accent : C.line;
  const body = [pairEnds(paint(on ? C.work + C.bold : C.dim, String(turn.number).padStart(2)) + "  " + meta(turn), paint(on ? C.work : C.dim, on ? say("running") : ago(turn.lastAt)), inner)];
  const prompt = open ? wrap(turn.prompt, inner, C.text + C.bold) : short(wrap(oneLine(turn.prompt), inner, C.text + C.bold), 2, inner);
  body.push(...prompt);
  if (on) body.push(...nowLines(turn, inner));
  else if (open) body.push("", ...markdown(turn.answer || say("noAnswer"), inner));
  else body.push(...short(wrap(firstWords(turn.answer) || say("noAnswer"), inner, C.soft), 2, inner));
  return [paint(edge, "╭" + "─".repeat(w - 2) + "╮"), ...body.map((l) => paint(edge, "│") + " " + fit(l, inner) + " " + paint(edge, "│")), paint(edge, "╰" + "─".repeat(w - 2) + "╯")];
}

function narrowLines(turn, index, w) {
  const on = running(turn), chosen = index === state.chosen, open = state.open.has(turn.number), inner = w - 3;
  const mark = on ? paint(C.work, "◐") : paint(chosen ? C.accent : C.dim, chosen ? "●" : "○"), rail = paint(chosen ? C.accent : C.line, "│");
  const lines = [pairEnds(paint(on ? C.work : C.dim, clock(turn.at)), paint(on ? C.work : C.dim, long((on ? Date.now() : turn.lastAt) - turn.at)), inner)];
  lines.push(...(open ? wrap(turn.prompt, inner, C.text + C.bold) : short(wrap(oneLine(turn.prompt), inner, C.text), 2, inner)));
  if (on) lines.push(...nowLines(turn, inner));
  else if (open) lines.push("", ...markdown(turn.answer || say("noAnswer"), inner));
  else lines.push(fit(paint(C.dim, firstWords(turn.answer) || say("noAnswer")), inner));
  return [...lines.map((l, i) => `${i ? rail : mark} ${fit(l, inner)} `), `${paint(C.line, "│")}${" ".repeat(w - 1)}`];
}

function listLines(turn, index, w) {
  const on = running(turn), chosen = index === state.chosen, back = chosen ? C.chosen : "", inner = w - 3;
  const lines = [pairEnds(paint(on ? C.work : chosen ? C.accent : C.dim, String(turn.number).padStart(2) + "  " + clock(turn.at)), paint(on ? C.work : C.dim, on ? say("running") : long(turn.lastAt - turn.at)), inner),
    ...short(wrap(oneLine(turn.prompt), inner, chosen ? C.text + C.bold : C.soft), 2, inner)];
  const tint = (s) => back ? back + s.replaceAll("\x1b[0m", "\x1b[0m" + back) + "\x1b[0m" : s;
  return [...lines.map((l) => paint(chosen ? C.accent : C.line, chosen ? "▌" : " ") + tint(" " + fit(l, inner) + " ")), " ".repeat(w)];
}

/** A scrolling list that starts at the newest item and keeps the chosen one in sight. */
function column(turns, draw, w, h, y0) {
  const lines = [], starts = [];
  turns.forEach((t, i) => { starts.push(lines.length); for (const l of draw(t, i, w)) lines.push([l, i]); });
  starts.push(lines.length);
  const max = Math.max(0, lines.length - h), i = state.chosen;
  if (state.stick) state.top = max;
  else if (state.show) { const a = starts[i], b = starts[i + 1]; if (a < state.top || b - a > h) state.top = a; else if (b > state.top + h) state.top = b - h; }
  state.show = false; state.top = Math.max(0, Math.min(max, state.top));
  const seen = lines.slice(state.top, state.top + h);
  seen.forEach(([, n], y) => { hits[y0 + y] = n; });
  return Array.from({ length: h }, (_, y) => seen[y]?.[0] ?? " ".repeat(w));
}

export function frame(w, h) {
  hits = [];
  if (state.view === "split" && w < 76) { state.view = "cards"; try { return frame(w, h); } finally { state.view = "split"; } }
  const pad = state.view === "narrow" ? 1 : 2, inner = w - pad * 2, side = " ".repeat(pad);
  const turns = shown();
  if (!talk?.turns.length) return Array.from({ length: h }, (_, y) => fit(y === 1 ? side + paint(C.soft, say(talk ? "noRequests" : "notFound")) : "", w));
  if (state.stick || state.chosen < 0 || state.chosen >= turns.length) state.chosen = turns.length - 1;
  const on = working(), last = talk.turns.at(-1);
  const status = on ? paint(C.work, `◐ ${state.view === "narrow" ? "" : say("working") + " "}${long(Date.now() - last.at)}`) : paint(C.good, `● ${say("done")}`);
  const head = state.view === "narrow"
    ? [pairEnds(paint(C.text + C.bold, say("requests", talk.turns.length)), status, inner), paint(C.line, "─".repeat(inner))]
    : [pairEnds(paint(C.text + C.bold, talk.title || say("conversation")), status, inner), paint(C.dim, `${(session?.cwd || talk.folder).replace(/^\/Users\/[^/]+/, "~")}   ${say("requests", talk.turns.length)}`), ""];
  const hints = (...pairs) => pairs.reduce((line, [k, name]) => { const next = `${line}${line ? "   " : ""}${k} ${say(name)}`; return width(next) <= inner ? next : line; }, "");
  const keys = state.typing || state.find ? paint(C.accent, `${say("find")}: ${state.find || ""}${state.typing ? "▏" : ""}`) + paint(C.dim, `   (${turns.length})   ${state.typing ? `Enter ${say("accept")}` : `/ ${say("again")}`}   Esc ${say("clear")}`)
    : state.note ? paint(C.good, state.note)
    : paint(C.dim, state.view === "narrow" ? hints(["↑↓", "select"], ["Enter", "open"])
      : state.view === "split" ? hints(["↑↓", "select"], ["q", "close"], ["v", "view"], ["/", "find"], ["y", "copy"], ["d u", "scroll"], ["Tab", "toAnswer"], ...(byFolder ? [["n", "next"]] : []))
      : hints(["↑↓", "select"], ["Enter", "open"], ["q", "close"], ["v", "view"], ["/", "find"], ["y", "copy"], ...(byFolder ? [["n", "next"]] : [])));
  const roomH = h - head.length - 2, y0 = head.length;
  let body;
  if (!turns.length) body = Array.from({ length: roomH }, (_, y) => fit(y === 1 ? paint(C.soft, say("noMatch")) : "", inner));
  else if (state.view === "split") {
    const lw = Math.max(24, Math.min(46, Math.floor(inner * 0.36))), rw = inner - lw - 3, turn = turns[state.chosen];
    const left = column(turns, listLines, lw, roomH, y0);
    const all = [pairEnds(meta(turn), paint(C.dim, `${clock(turn.at)}   ${ago(turn.lastAt)}`), rw), "", ...wrap(turn.prompt, rw, C.text + C.bold), paint(C.line, "─".repeat(rw)),
      ...(running(turn) ? [...nowLines(turn, rw), ""] : []), ...markdown(turn.answer || (running(turn) ? "" : say("noAnswer")), rw)];
    state.answerTop = Math.max(0, Math.min(state.answerTop, Math.max(0, all.length - roomH)));
    const more = all.length - roomH - state.answerTop;
    body = left.map((l, y) => l + paint(state.side === "answer" ? C.accent : C.line, " │ ") + (y === roomH - 1 && more > 0 ? fit(paint(C.dim, `↓ ${say("more", more)}`), rw) : fit(all[state.answerTop + y] || "", rw)));
  } else body = column(turns, state.view === "narrow" ? narrowLines : cardLines, inner, roomH, y0);
  return [...head, ...body, "", keys].map((l) => side + fit(l, inner) + side);
}

function move(by) { const n = shown().length; if (!n) return; state.chosen = Math.max(0, Math.min(n - 1, state.chosen + by)); state.stick = state.chosen === n - 1 && !state.open.size; state.show = true; state.answerTop = 0; }
function scroll(by, inAnswer) { if (inAnswer) state.answerTop += by; else { state.stick = false; state.top += by; } }
function toggle() { const t = shown()[state.chosen]; if (!t) return; if (state.view === "split") { state.side = state.side === "list" ? "answer" : "list"; return; } state.open.has(t.number) ? state.open.delete(t.number) : state.open.add(t.number); state.stick = false; state.show = true; }

function key(k) {
  state.note = "";
  if (state.typing) {
    if (k === "\r") state.typing = false; else if (k === "\x1b") { state.typing = false; state.find = null; }
    else if (k === "\x7f") state.find = [...state.find].slice(0, -1).join(""); else if (!/^[\x00-\x1f\x1b]/.test(k)) state.find += k;
    state.chosen = shown().length - 1; state.stick = true; return;
  }
  const half = Math.floor((process.stdout.rows || 30) / 2), answer = state.view === "split" && state.side === "answer";
  if (k === "q" || k === "\x03") return quit();
  if (k === "\x1b") { if (state.find) { state.find = null; state.stick = true; } else if (state.view !== "narrow") quit(); return; }
  if (k === "j" || k === "\x1b[B") answer ? scroll(1, true) : move(1);
  else if (k === "k" || k === "\x1b[A") answer ? scroll(-1, true) : move(-1);
  else if (k === "g") move(-1e6); else if (k === "G") { move(1e6); state.stick = true; }
  else if (k === "d" || k === " " || k === "\x1b[6~") scroll(half, state.view === "split"); else if (k === "u" || k === "\x1b[5~") scroll(-half, state.view === "split");
  else if (k === "\r") toggle(); else if (k === "\t") state.side = state.side === "list" ? "answer" : "list";
  else if (k === "n" && byFolder) nextConversation();
  else if (k === "/") { state.typing = true; state.find = ""; }
  else if (k === "v") { state.view = VIEWS[(VIEWS.indexOf(state.view) + 1) % 3]; state.show = true; if (!option("view") && !option("dump")) try { fs.mkdirSync(path.dirname(REMEMBERED), { recursive: true }); fs.writeFileSync(REMEMBERED, state.view); } catch { /* still changes this time */ } }
  else if (k === "y") { const t = shown()[state.chosen]; if (t?.answer) { copy(t.answer); state.note = say("copied", t.number); } }
}

/** Uses the system clipboard, or asks the terminal to copy (also over SSH). */
function copy(text) {
  for (const [command, ...args] of [["pbcopy"], ["wl-copy"], ["xclip", "-selection", "clipboard"]]) if (spawnSync(command, args, { input: text, env: { ...process.env, LC_ALL: "en_US.UTF-8" }, stdio: ["pipe", "ignore", "ignore"], timeout: 2000 }).status === 0) return;
  process.stdout.write(`\x1b]52;c;${Buffer.from(text).toString("base64")}\x07`);
}

let last = "";
function draw(force) {
  const w = process.stdout.columns || 100, h = process.stdout.rows || 30;
  const out = frame(w, h).map((l, y) => `\x1b[${y + 1};1H${l}`).join("");
  if (force || out !== last) { last = out; process.stdout.write("\x1b[?2026h" + out + "\x1b[?2026l"); }
}
function quit() { process.stdout.write("\x1b[?1006l\x1b[?1000l\x1b[?25h\x1b[?1049l"); process.exit(0); }

function input(raw) {
  const text = raw.replace(/\x1b\]11;rgb:([0-9a-f]+)\/([0-9a-f]+)\/([0-9a-f]+)(?:\x07|\x1b\\)/gi, (_, ...c) => { // the terminal's answer: its background colour
    const [r, g, b] = c.slice(0, 3).map((x) => parseInt(x, 16) / (16 ** x.length - 1));
    if (!process.env.REQUEST_CARDS_THEME && 0.3 * r + 0.59 * g + 0.11 * b > 0.5) useLightColours();
    return "";
  });
  for (const m of text.matchAll(/\x1b\[<(\d+);(\d+);(\d+)([Mm])|\x1b\[[0-9;]*[A-Za-z~]|\x1b|[\s\S]/gu)) {
    if (m[1] === undefined) { key(m[0]); continue; }
    const button = +m[1], x = +m[2], y = +m[3] - 1, w = process.stdout.columns, inAnswer = state.view === "split" && x > Math.max(24, Math.min(46, Math.floor((w - 4) * 0.36))) + 4;
    if (button === 64 || button === 65) scroll(button === 64 ? -3 : 3, inAnswer);
    else if (button === 0 && m[4] === "M" && !inAnswer && hits[y] !== undefined) { const again = hits[y] === state.chosen; move(hits[y] - state.chosen); state.stick = false; if (state.view !== "split" && (again || state.view === "cards")) toggle(); }
  }
  draw();
}

if (process.env.REQUEST_CARDS_THEME === "light") useLightColours();
follow(); talk?.update();
if (option("dump")) { const [w, h] = option("dump").split("x").map(Number); frame(w, h); for (const k of option("keys")) key(k === "E" ? "\r" : k); process.stdout.write(frame(w, h).join("\n") + "\n"); process.exit(0); }
process.stdout.write("\x1b[?1049h\x1b[?25l\x1b[?1000h\x1b[?1006h\x1b[2J\x1b]11;?\x07");
process.stdin.setRawMode?.(true); process.stdin.setEncoding("utf8"); process.stdin.on("data", input);
process.stdout.on("resize", () => { process.stdout.write("\x1b[2J"); draw(true); });
process.on("SIGTERM", quit); process.on("SIGHUP", quit);
let tick = 0;
setInterval(() => { tick += 1; if (tick % (sameTab ? 10 : 3) === 0 && (pane || sameTab || (byFolder && !talk))) follow(); else if (session?.file) try { session = { ...JSON.parse(fs.readFileSync(session.file, "utf8")), file: session.file }; } catch { session = null; } talk?.update(); draw(); }, 1000);
draw(true);
