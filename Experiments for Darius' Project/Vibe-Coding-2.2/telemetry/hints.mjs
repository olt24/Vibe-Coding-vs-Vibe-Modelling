// Recovers the name of an OpenSpec change when the hook event itself carries none
// (e.g. tasks.md written by a shell command with a relative path).
//  * newestChange(cwd): at record time, the active change folder touched most recently.
//  * transcriptHints(session): after the fact, every `openspec/changes/<name>/...` path that the
//    session's tool calls mention, as [{ time, change }] in time order (archive excluded).
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { CENTRAL } from "./config.mjs";

const newest = (dir) => {
  let t = 0;
  try {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      t = Math.max(t, e.isDirectory() ? newest(p) : fs.statSync(p).mtimeMs);
    }
  } catch {}
  return t;
};

export function newestChange(cwd) {
  const base = path.join(cwd, "openspec", "changes");
  let best = "", bt = 0;
  try {
    for (const d of fs.readdirSync(base, { withFileTypes: true })) {
      if (!d.isDirectory() || d.name === "archive") continue;
      const t = newest(path.join(base, d.name));
      if (t > bt) { bt = t; best = d.name; }
    }
  } catch {}
  return best;
}

const PATH_RE = /openspec[\/]+changes[\/]+([a-z0-9][a-z0-9-]*)/g;

function findTranscript(session) {
  const roots = [path.join(CENTRAL, "transcripts"), path.join(os.homedir(), ".claude", "projects")];
  for (const root of roots) {
    let dirs = [];
    try { dirs = fs.readdirSync(root, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => path.join(root, e.name)); } catch {}
    for (const d of dirs) {
      const direct = path.join(d, `${session}.jsonl`);
      if (fs.existsSync(direct)) return direct;
    }
  }
  return "";
}

export function transcriptHints(session) {
  const file = findTranscript(session);
  if (!file) return [];
  const out = [];
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    if (!line.includes("openspec")) continue;
    let j; try { j = JSON.parse(line); } catch { continue; }
    if (j.type !== "assistant" || !Array.isArray(j.message?.content)) continue;
    for (const b of j.message.content) {
      if (b.type !== "tool_use") continue;
      for (const m of JSON.stringify(b.input).replace(/\\/g, "/").matchAll(PATH_RE))
        if (m[1] !== "archive") out.push({ time: j.timestamp, change: m[1] });
    }
  }
  return out.sort((a, b) => a.time.localeCompare(b.time));
}
