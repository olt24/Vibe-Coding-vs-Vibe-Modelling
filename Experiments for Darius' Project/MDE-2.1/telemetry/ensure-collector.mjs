// SessionStart hook:
//  1. records which project folder this session belongs to (registry.json in the central folder)
//  2. starts the shared collector in the background if it is not already listening.
// The hook receives JSON on stdin with session_id and cwd.
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { CENTRAL, parseJson } from "./config.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));

function register(input) {
  let data = {};
  try { data = parseJson(input); } catch {}
  const cwd = data.cwd || process.cwd();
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

function ensureCollector() {
  const s = net.connect(4318, "127.0.0.1");
  s.on("connect", () => s.destroy()); // already running
  s.on("error", () => {
    spawn(process.execPath, [path.join(here, "collector.mjs")], {
      detached: true,
      stdio: "ignore",
      windowsHide: true,
    }).unref();
  });
}

let input = "";
let done = false;
const finish = () => {
  if (done) return;
  done = true;
  try { register(input); } catch {}
  ensureCollector();
};
if (process.stdin.isTTY) {
  finish();
} else {
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (c) => (input += c));
  process.stdin.on("end", finish);
  setTimeout(finish, 2000); // safety net if stdin never closes
}
