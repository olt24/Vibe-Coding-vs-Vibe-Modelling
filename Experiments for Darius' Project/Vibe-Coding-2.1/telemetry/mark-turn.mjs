// Stop hook (end of every Claude turn): infers which OpenSpec change and stage the turn was about
// by looking at what happened in <repo>/openspec/changes, and appends a "turn" marker to
// <CENTRAL>/markers.jsonl. Works with natural-language prompts like "go on with the next step".
//  - new change folder appeared            -> propose
//  - a change moved into changes/archive   -> archive
//  - ticked task boxes in tasks.md         -> apply
//  - artifacts edited, no task progress    -> propose (no tasks yet) / update
//  - nothing detectable                    -> the current change; apply if it has open tasks, else propose
// Prints NOTHING (a Stop hook must not block or add output).
import fs from "node:fs";
import path from "node:path";
import { CENTRAL, parseJson, projectDir } from "./config.mjs";
import { ensureCollector } from "./start-collector.mjs";

const readJson = (f, fb) => { try { return parseJson(fs.readFileSync(f, "utf8")); } catch { return fb; } };

function newestMtime(dir) {
  let t = 0;
  try {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      t = Math.max(t, e.isDirectory() ? newestMtime(p) : fs.statSync(p).mtimeMs);
    }
  } catch {}
  return t;
}

function snapshot(cwd) {
  const base = path.join(cwd, "openspec", "changes");
  const active = {};
  let archived = [];
  try {
    for (const d of fs.readdirSync(base, { withFileTypes: true })) {
      if (!d.isDirectory()) continue;
      if (d.name === "archive") {
        try { archived = fs.readdirSync(path.join(base, "archive")); } catch {}
        continue;
      }
      const dir = path.join(base, d.name);
      let tasks = "";
      try { tasks = fs.readFileSync(path.join(dir, "tasks.md"), "utf8"); } catch {}
      const done = (tasks.match(/^\s*[-*]\s+\[[xX]\]/gm) || []).length;
      const total = (tasks.match(/^\s*[-*]\s+\[[ xX]\]/gm) || []).length;
      active[d.name] = { done, total, hasTasks: total > 0, mtime: newestMtime(dir) };
    }
  } catch {}
  return { active, archived };
}

const isArchived = (list, n) => list.some((a) => a === n || a.endsWith("-" + n));

function run(input) {
  let data = {};
  try { data = parseJson(input); } catch {}
  const cwd = projectDir(data);
  const project = path.basename(cwd);
  fs.mkdirSync(CENTRAL, { recursive: true });

  const stateFile = path.join(CENTRAL, "state-turn.json");
  const all = readJson(stateFile, {});
  const prev = all[project] ?? {};
  const cur = snapshot(cwd);
  const names = Object.keys(cur.active);
  let change = "";
  let stage = "";

  if (prev.snap) {
    for (const n of Object.keys(prev.snap.active))
      if (!cur.active[n] && isArchived(cur.archived, n) && !isArchived(prev.snap.archived, n)) { change = n; stage = "archive"; }
    if (!change) for (const n of names) if (!prev.snap.active[n]) { change = n; stage = "propose"; }
    if (!change) for (const n of names) if (cur.active[n].done > prev.snap.active[n].done) { change = n; stage = "apply"; }
    if (!change) for (const n of names)
      if (cur.active[n].mtime > prev.snap.active[n].mtime) {
        change = n;
        stage = prev.snap.active[n].hasTasks ? "update" : "propose";
      }
  }
  if (!change) {
    const newest = [...names].sort((a, b) => cur.active[b].mtime - cur.active[a].mtime)[0];
    change = prev.change && cur.active[prev.change] ? prev.change : newest || "";
    if (change) stage = cur.active[change].hasTasks ? "apply" : "propose";
  }

  fs.appendFileSync(
    path.join(CENTRAL, "markers.jsonl"),
    JSON.stringify({ kind: "turn", time: new Date().toISOString(), session: data.session_id ?? "", project, change, stage, source: "inferred" }) + "\n"
  );
  all[project] = { snap: cur, change: stage === "archive" ? "" : change };
  fs.writeFileSync(stateFile, JSON.stringify(all, null, 2));
}

let input = "";
let done = false;
const finish = () => {
  if (done) return;
  done = true;
  try { run(input); } catch {}
  ensureCollector(`turn-end ${path.basename(projectDir())}`).finally(() => process.exit(0));
};
if (process.stdin.isTTY) {
  finish();
} else {
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (c) => (input += c));
  process.stdin.on("end", finish);
  setTimeout(finish, 2000);
}
