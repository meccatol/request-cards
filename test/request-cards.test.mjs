import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { Conversation } from "../conversation.mjs";
import { complete, LANGUAGES, match } from "../languages.mjs";
import { firstWords, fit, markdown, width } from "../text.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const at = (s) => new Date(Date.UTC(2026, 0, 1, 9, 0, s)).toISOString();
const human = (text, s) => ({ type: "user", timestamp: at(s), origin: { kind: "human" }, cwd: "/work/shop", message: { role: "user", content: text } });
const claude = (content, stop, s) => ({ type: "assistant", timestamp: at(s), message: { stop_reason: stop, content } });
const lines = [
  human("Why does checkout fail?\nSome customers only", 0),
  claude([{ type: "tool_use", name: "Bash", input: { description: "Read the logs" } }], "tool_use", 2),
  { type: "user", timestamp: at(3), message: { role: "user", content: [{ type: "tool_result", content: "ok" }] } },
  { type: "user", timestamp: at(3), isMeta: true, message: { role: "user", content: "not typed by a person" } },
  claude([{ type: "text", text: "Two codes at once.\n\n| 이름 | Result |\n|---|---|\n| 결제 | `fails` |" }], "end_turn", 5),
  human("고쳐줘", 10),
  claude([{ type: "tool_use", name: "Edit", input: { file_path: "/work/shop/cart.ts" } }], "tool_use", 12),
];
const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "request-cards-")), "a.jsonl");
fs.writeFileSync(file, lines.map((l) => JSON.stringify(l) + "\n").join(""));

test("pairs each request with its answer and ignores what people did not type", () => {
  const talk = new Conversation(file);
  talk.update();
  assert.equal(talk.turns.length, 2);
  assert.match(talk.turns[0].answer, /^Two codes/);
  assert.deepEqual([talk.turns[0].done, talk.turns[0].tools, talk.turns[1].done, talk.turns[1].doing], [true, 1, false, "cart.ts"]);
});

test("follows a line that arrives in two pieces", () => {
  const copy = file + ".live", talk = new Conversation(copy), more = JSON.stringify(claude([{ type: "text", text: "고쳤습니다" }], "end_turn", 20)) + "\n";
  fs.copyFileSync(file, copy); talk.update();
  const bytes = Buffer.from(more), cut = bytes.indexOf(Buffer.from("쳤")) + 1; // inside a character
  fs.appendFileSync(copy, bytes.subarray(0, cut)); talk.update();
  assert.equal(talk.turns[1].done, false);
  fs.appendFileSync(copy, bytes.subarray(cut)); talk.update();
  assert.equal(talk.turns[1].answer, "고쳤습니다");
});

test("reads a Codex conversation", () => {
  const codex = path.join(path.dirname(file), "rollout-b.jsonl"), event = (payload, s) => ({ timestamp: at(s), type: "event_msg", payload });
  const item = (item, s) => event({ type: "item_completed", item }, s);
  fs.writeFileSync(codex, [
    { timestamp: at(0), type: "session_meta", payload: { id: "b", cwd: "/work/shop" } },
    { timestamp: at(0), type: "response_item", payload: { type: "message", role: "user", content: [{ type: "input_text", text: "<environment_context>" }] } },
    item({ type: "UserMessage", content: [{ type: "text", text: "Why does checkout fail?" }] }, 1),
    item({ type: "Reasoning", summary_text: [] }, 2),
    item({ type: "CommandExecution", command: ["/bin/zsh", "-lc", "cat cart.ts"] }, 3),
    item({ type: "AgentMessage", content: [{ type: "Text", text: "Two codes at once." }] }, 4),
    event({ type: "task_complete", last_agent_message: "Two codes at once." }, 5),
    item({ type: "UserMessage", content: [{ type: "text", text: "Fix it" }] }, 9),
    item({ type: "CommandExecution", command: ["/bin/zsh", "-lc", "npm test"] }, 10),
  ].map((l) => JSON.stringify(l) + "\n").join(""));
  const talk = new Conversation(codex);
  talk.update();
  assert.deepEqual(talk.turns.map((t) => [t.prompt, t.answer, t.tools, t.done, t.doing]), [["Why does checkout fail?", "Two codes at once.", 1, true, ""], ["Fix it", "", 1, false, "npm test"]]);
  assert.equal(talk.folder, "/work/shop");
});

test("a card shows the words of an answer, not its Markdown", () => {
  assert.equal(firstWords("`sleep 15` ended.\n\n## Next\n\n```sh\nls\n```\n- **One**\n- Two\n\n| a |\n|---|"), "sleep 15 ended. One Two");
});

test("every language has every word", () => {
  assert.equal(LANGUAGES.length, 11);
  assert.ok(complete());
  assert.deepEqual(["ko-KR", "zh_TW.UTF-8", "zh-Hans-CN", "pt", "sv"].map(match), ["ko", "zh-Hant", "zh-Hans", "pt-BR", ""]);
});

test("wide characters keep their place", () => {
  assert.equal(width("한글ab"), 6);
  assert.equal(width(fit("한글입니다", 6)), 6);
  for (const line of markdown("| 이름 | Result |\n|---|---|\n| 결제 | `fails` |", 30)) assert.ok(width(line) <= 30);
});

test("every line fills the screen exactly, in every language, view and size", () => {
  for (const language of LANGUAGES) for (const view of ["cards", "split", "narrow"]) for (const w of [24, 60, 110]) {
    const out = execFileSync(process.execPath, ["screen.mjs", "--file", file, "--view", view, "--dump", `${w}x20`, "--keys", "kE"], { cwd: root, encoding: "utf8", env: { ...process.env, REQUEST_CARDS_LANGUAGE: language } }).split("\n").slice(0, -1);
    assert.equal(out.length, 20);
    for (const line of out) assert.equal(width(line), w, `${language} ${view} ${w}`);
  }
});
