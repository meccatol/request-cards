// Reads a Claude Code transcript as turns: one request and its answer. It only ever reads.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { say } from "./languages.mjs";

const HOME = os.homedir();
// ~/.claude, plus any other folder used as CLAUDE_CONFIG_DIR for a second account
const CONFIG_FOLDERS = [...new Set([process.env.CLAUDE_CONFIG_DIR, path.join(HOME, ".claude"), ...fs.readdirSync(HOME).filter((n) => n.startsWith(".claude-")).map((n) => path.join(HOME, n))].filter((f) => f && fs.existsSync(path.join(f, "projects"))))];
const HERDR = process.env.HERDR_BIN_PATH || path.join(HOME, ".local/bin/herdr");
const readJson = (file) => { try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return null; } };

/** The session of the Claude running in a Herdr pane. */
export function sessionOfPane(pane) {
  try {
    const out = execFileSync(HERDR, ["pane", "process-info", "--pane", pane], { encoding: "utf8", timeout: 4000 });
    const info = JSON.parse(out).result.process_info;
    const pids = [info.foreground_process_group_id, ...info.foreground_processes.map((p) => p.pid)];
    for (const pid of pids) for (const folder of CONFIG_FOLDERS) {
      const file = path.join(folder, "sessions", `${pid}.json`);
      const found = readJson(file);
      if (found?.sessionId) return { ...found, file };
    }
  } catch { /* the pane is gone, or it is not Claude */ }
  return null;
}

/** Herdr app: the session of the Claude in the same tab as this screen. */
export function sessionOfSameTab() {
  const hc = path.join(HOME, ".local/bin/hc"), ask = (...args) => JSON.parse(execFileSync(hc, [...args, "--json"], { encoding: "utf8", timeout: 4000 }));
  try {
    const me = ask("get", process.env.HC_TERMINAL_ID), tab = (me.terminal || me).labels["herdr.tab"];
    const list = ask("ls");
    for (const { address } of list.terminals || list) {
      const found = ask("get", address), t = found.terminal || found;
      if (address === process.env.HC_TERMINAL_ID || t.labels?.["herdr.tab"] !== tab) continue;
      for (const folder of CONFIG_FOLDERS) {
        const file = path.join(folder, "sessions", `${t.foreground?.pid}.json`), session = readJson(file);
        if (session?.sessionId) return { ...session, file };
      }
    }
  } catch { /* no Claude in this tab */ }
  return null;
}

export function transcriptFile(sessionId) {
  for (const config of CONFIG_FOLDERS) for (const folder of fs.readdirSync(path.join(config, "projects"))) {
    const file = path.join(config, "projects", folder, `${sessionId}.jsonl`);
    if (fs.existsSync(file)) return file;
  }
  return null;
}

const plain = (content) => typeof content === "string" ? content
  : (content || []).map((x) => x.type === "text" ? x.text : x.type === "image" ? say("image") : "").filter(Boolean).join("\n");
const clean = (text) => text.replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, "")
  .replace(/<pasted_content[^>]*>[\s\S]*?<\/pasted_content[^>]*>/g, () => say("pasted")).replace(/\r/g, "").trim();

export class Conversation {
  constructor(file) { this.file = file; this.offset = 0; this.rest = Buffer.alloc(0); this.turns = []; this.title = ""; this.folder = ""; }

  /** Read what was added since last time. */
  update() {
    let size;
    try { size = fs.statSync(this.file).size; } catch { return false; }
    if (size < this.offset) { this.offset = 0; this.rest = Buffer.alloc(0); this.turns = []; }
    if (size === this.offset) return false;
    const fd = fs.openSync(this.file, "r");
    const chunk = Buffer.alloc(8 << 20);
    try {
      while (this.offset < size) {
        const n = fs.readSync(fd, chunk, 0, Math.min(chunk.length, size - this.offset), this.offset);
        if (!n) break;
        this.offset += n;
        const data = Buffer.concat([this.rest, chunk.subarray(0, n)]);
        const end = data.lastIndexOf(10);
        if (end < 0) { this.rest = data; continue; }
        this.rest = Buffer.from(data.subarray(end + 1));
        for (const line of data.subarray(0, end).toString("utf8").split("\n")) this.line(line);
      }
    } finally { fs.closeSync(fd); }
    return true;
  }

  line(line) {
    if (!/"type":\s*"(user|assistant|ai-title|custom-title|queued_command|system)"/.test(line)) return;
    let j;
    try { j = JSON.parse(line); } catch { return; }
    if (j.isSidechain) return;
    if (j.cwd && !this.folder) this.folder = j.cwd;
    if (j.type === "ai-title" && !this.named) { this.title = j.aiTitle; return; }
    if (j.type === "custom-title") { this.title = j.customTitle; this.named = true; return; }
    const at = Date.parse(j.timestamp) || 0;
    if (j.type === "user" && !j.isMeta && j.origin?.kind === "human") return this.ask(clean(plain(j.message.content)), at);
    const queued = j.type === "attachment" && j.attachment?.type === "queued_command" ? j.attachment : null;
    if (queued && !queued.isMeta && (queued.origin ? queued.origin.kind === "human" : queued.commandMode === "prompt")) {
      const text = clean(plain(queued.prompt));
      if (!text.startsWith("<")) this.ask(text, at);
      return;
    }
    const turn = this.turns.at(-1);
    if (!turn) return;
    if (j.type === "assistant") {
      turn.lastAt = at;
      for (const x of j.message?.content || []) {
        if (x.type === "text" && x.text.trim()) { turn.answer = x.text.trim(); turn.doing = ""; }
        if (x.type === "tool_use") { turn.tools += 1; turn.doing = x.input?.description || x.input?.file_path?.split("/").pop() || x.name; }
      }
      turn.done = j.message?.stop_reason === "end_turn";
      turn.version += 1;
    } else if (j.type === "system" && j.subtype === "turn_duration") { turn.done = true; turn.version += 1; }
  }

  ask(text, at) {
    if (!text) return;
    const before = this.turns.at(-1);
    if (before && !before.done) before.done = true;
    this.turns.push({ number: this.turns.length + 1, prompt: text, at, lastAt: at, answer: "", tools: 0, doing: "", done: false, version: 0 });
  }
}

/** Optional progress file for long jobs (see README). Ignored once it is 10 minutes old. */
export function progressOf(folder) {
  const file = path.join(HOME, ".claude/progress", folder.replaceAll("/", "-") + ".txt");
  try {
    const age = Date.now() - fs.statSync(file).mtimeMs;
    const lines = fs.readFileSync(file, "utf8").split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length || age > 600000) return null;
    const korean = lines[0].match(/전체\s*(\d+)\D{0,6}중\s*(\d+)/), m = korean || lines[0].match(/(\d+)\s*\/\s*(\d+)/);
    const left = lines[0].match(/(?:남은 예상|left)\s*(약\s*[^,]+|~[^,]+)/);
    return { total: m ? +m[korean ? 1 : 2] : 0, done: m ? +m[korean ? 2 : 1] : 0, left: left ? left[1].trim() : "", first: lines[0].replace(/^Claude 진행\s*[\d:]*,?\s*/, ""), more: lines.slice(1), age };
  } catch { return null; }
}
