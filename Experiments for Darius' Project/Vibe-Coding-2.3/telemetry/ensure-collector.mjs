// SessionStart hook:
//  1. records which project folder this session belongs to (registry.json in the central folder)
//  2. starts the shared collector in the background if it is not already listening.
// The hook receives JSON on stdin with session_id and cwd.
import fs from "node:fs";
import path from "node:path";
import { CENTRAL, parseJson, projectDir } from "./config.mjs";
import { ensureCollector } from "./start-collector.mjs";

const checkOnly = process.argv.includes("--check-only"); // restart the collector, register nothing

function register(input) {
  let data = {};
  try { data = parseJson(input); } catch {}
  const cwd = projectDir(data);
  if (!data.session_id) return;

  let phase = "";
  try { phase = fs.readFileSync(path.join(cwd, "telemetry", "phase.txt"), "utf8").trim(); } catch {}

  fs.mkdirSync(CENTRAL, { recursive: true });
  const file = path.join(CENTRAL, "registry.json");
  let reg = {};
  try { reg = parseJson(fs.readFileSync(file, "utf8")); } catch {}
  reg[data.session_id] = { project: path.basename(cwd), phase, started: new Date().toISOString() };
  fs.writeFileSync(file, JSON.stringify(reg, null, 2));
}

let input = "";
let done = false;
const finish = () => {
  if (done) return;
  done = true;
  if (!checkOnly) try { register(input); } catch {}
  ensureCollector(`${checkOnly ? "after-failed-tool" : "session-start"} ${path.basename(projectDir())}`);
};
if (process.stdin.isTTY) {
  finish();
} else {
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (c) => (input += c));
  process.stdin.on("end", finish);
  setTimeout(finish, 2000); // safety net if stdin never closes
}
