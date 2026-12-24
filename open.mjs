// Runs from a key. popup: over the tab. side: a thin pane on the right, or away again if it is there.
import { execFileSync } from "node:child_process";
import { sessionOfPane } from "./conversation.mjs";

const herdr = process.env.HERDR_BIN_PATH || `${process.env.HOME}/.local/bin/herdr`;
const run = (...args) => { const out = execFileSync(herdr, args, { encoding: "utf8" }); try { return JSON.parse(out).result; } catch { return out; } };
const context = JSON.parse(process.env.HERDR_PLUGIN_CONTEXT_JSON || "{}");
const here = process.env.HERDR_PANE_ID || context.focused_pane_id || context.pane_id;
const panes = run("pane", "list").panes;
const tab = panes.find((p) => p.pane_id === here)?.tab_id;
const near = panes.filter((p) => p.tab_id === tab);
const mode = process.argv[2];

const attached = near.find((p) => p.label === "Requests");
if (mode === "side" && attached) run("plugin", "pane", "close", attached.pane_id);
else {
  // when the focused pane is not Claude, use the Claude pane of the same tab
  const target = [here, ...near.map((p) => p.pane_id)].find((id) => id && sessionOfPane(id)) || here;
  const args = ["plugin", "pane", "open", "--plugin", "meccatol.request-cards", "--entrypoint", mode, "--env", `REQUEST_CARDS_PANE=${target}`];
  if (mode === "side") {
    args.push("--target-pane", target, "--direction", "right", "--no-focus");
    const opened = run(...args), id = opened?.plugin_pane?.pane?.pane_id || opened?.pane?.pane_id;
    if (id) for (let i = 0; i < 12; i += 1) { // it opens at half the tab; narrow it to about 40 columns
      const layout = run("pane", "layout", "--pane", id), me = JSON.stringify(layout).match(new RegExp(`"pane_id":"${id}"[^}]*?"rect":\\{[^}]*?"width":(\\d+)`));
      if (!me || +me[1] <= 40) break;
      run("pane", "resize", "--pane", id, "--direction", "right", "--amount", "0.05");
    }
  } else run(...args);
}
