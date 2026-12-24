// Pick one with REQUEST_CARDS_LANGUAGE, or a file named "language" in the plugin's config folder; otherwise macOS decides.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { agoIn, durationIn, LANGUAGES, match, NAMES, word, WORDS } from "./words.mjs";

function wanted() {
  const fromFile = () => { try { return fs.readFileSync(path.join(os.homedir(), ".config/herdr/plugins/config/meccatol.request-cards/language"), "utf8").trim(); } catch { return ""; } };
  const fromSystem = () => { try { return execFileSync("/usr/bin/defaults", ["read", "-g", "AppleLanguages"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).match(/[a-z]{2,3}(-[\w-]+)?/i)?.[0]; } catch { return process.env.LC_ALL || process.env.LANG; } };
  return match(process.env.REQUEST_CARDS_LANGUAGE) || match(fromFile()) || match(fromSystem()) || "en";
}

export const language = wanted();
export const say = (name, n) => word(language, name, n);
export const complete = () => LANGUAGES.every((l) => WORDS[l].length === NAMES.length && WORDS[l].every(Boolean));
export const duration = (ms) => durationIn(language, ms);
export const ago = (at) => agoIn(language, at, Date.now());
export { LANGUAGES, match };
