// UserPromptSubmit hook: writes one marker per prompt to <CENTRAL>/markers.jsonl saying
// which OpenSpec change (feature) and stage (propose/update/apply/archive/...) is current.
// The summarizer later assigns every model call to the latest marker of its session.
// It prints NOTHING (stdout of this hook would be added to Claude's context).
import fs from "node:fs";
import path from "node:path";
import { CENTRAL, parseJson, projectDir } from "./config.mjs";
import { ensureCollector } from "./start-collector.mjs";

const CMD = /^\s*\/(?:opsx|openspec)[:\-](explore|propose|new|continue|ff|update|apply|verify|sync|bulk-archive|archive|onboard)(?:-change|-specs)?\b[ \t]*([\s\S]*)/;
const NAME = /^[a-z0-9][a-z0-9-]*$/;

const changesDir = (cwd) => path.join(cwd, "openspec", "changes");
function existingChanges(cwd) {
  try {
    return fs.readdirSync(changesDir(cwd), { withFileTypes: true })
      .filter((d) => d.isDirectory() && d.name !== "archive")
      .map((d) => ({ name: d.name, t: fs.statSync(path.join(changesDir(cwd), d.name)).mtimeMs }))
      .sort((a, b) => b.t - a.t)
      .map((d) => d.name);
  } catch { return []; }
}
const readJson = (file, fallback) => { try { return parseJson(fs.readFileSync(file, "utf8")); } catch { return fallback; } };

function run(input) {
  const data = readJson_(input);
  const cwd = projectDir(data);
  const project = path.basename(cwd);
  const prompt = String(data.prompt ?? "");
  fs.mkdirSync(CENTRAL, { recursive: true });

  const stateFile = path.join(CENTRAL, "state.json");
  const markerFile = path.join(CENTRAL, "markers.jsonl");
  const state = readJson(stateFile, {});
  const st = state[project] ?? { change: "", stage: "" };
  const existing = existingChanges(cwd);

  // A propose without a name: now that Claude has created it, resolve "(unnamed)" to the real folder name.
  if (st.change === "(unnamed)" && existing[0]) {
    try {
      const lines = fs.readFileSync(markerFile, "utf8").split("\n").filter(Boolean).map((l) => {
        const m = parseJson(l);
        if (m.project === project && m.change === "(unnamed)") m.change = existing[0];
        return JSON.stringify(m);
      });
      fs.writeFileSync(markerFile, lines.join("\n") + "\n");
    } catch {}
    st.change = existing[0];
  }

  const m = CMD.exec(prompt);
  if (m) {
    const stage = m[1] === "bulk-archive" ? "archive" : m[1];
    const first = (m[2].trim().split(/\s+/)[0] || "").replace(/^["'`]|["'`.,:]$/g, "");
    if (stage === "propose" || stage === "new") {
      // names are kebab-case with a hyphen; plain words from a description are not taken as names
      st.change = NAME.test(first) && first.includes("-") ? first : "(unnamed)";
    } else if (stage !== "explore") {
      if (NAME.test(first) && existing.includes(first)) st.change = first;
      else if (!st.change && existing[0]) st.change = existing[0];
    }
    st.stage = stage;
  }

  const marker = {
    time: new Date().toISOString(),
    session: data.session_id ?? "",
    project,
    change: st.change,
    stage: st.stage,
    command: Boolean(m),
    prompt_head: prompt.replace(/\s+/g, " ").slice(0, 80),
  };
  fs.appendFileSync(markerFile, JSON.stringify(marker) + "\n");

  // after an archive prompt the change is finished; later free prompts belong to no change
  state[project] = m && st.stage === "archive" ? { change: "", stage: "" } : st;
  fs.writeFileSync(stateFile, JSON.stringify(state, null, 2));
}

function readJson_(text) { try { return parseJson(text); } catch { return {}; } }

let input = "";
let done = false;
const finish = () => {
  if (done) return;
  done = true;
  try { run(input); } catch {}
  ensureCollector(`prompt ${path.basename(projectDir())}`).finally(() => process.exit(0));
};
if (process.stdin.isTTY) {
  finish();
} else {
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (c) => (input += c));
  process.stdin.on("end", finish);
  setTimeout(finish, 2000);
}
