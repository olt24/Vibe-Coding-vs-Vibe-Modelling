// PostToolUse hook: when a tool call is an OpenSpec lifecycle event (see events.mjs),
// append an "event" marker to <CENTRAL>/markers.jsonl. Prints NOTHING.
import fs from "node:fs";
import path from "node:path";
import { CENTRAL, parseJson, projectDir } from "./config.mjs";
import { ensureCollector } from "./start-collector.mjs";
import { classifyAll } from "./events.mjs";
import { newestChange } from "./hints.mjs";

function run(input) {
  let data = {};
  try { data = parseJson(input); } catch { return; }
  const evs = classifyAll(data.tool_name, data.tool_input);
  if (!evs.length) return;
  fs.mkdirSync(CENTRAL, { recursive: true });
  const time = new Date().toISOString();
  const project = path.basename(projectDir(data));
  // tasks.md written without a change name in the command: the change folder touched last is the one
  for (const ev of evs) if (ev.type === "tasks" && !ev.change) ev.change = newestChange(projectDir(data));
  const lines = evs.map((ev) =>
    JSON.stringify({
      kind: "event",
      time,
      session: data.session_id ?? "",
      project,
      type: ev.type,
      change: ev.change,
      ...(ev.skill ? { skill: ev.skill } : {}),
    }) + "\n"
  );
  fs.appendFileSync(path.join(CENTRAL, "markers.jsonl"), lines.join(""));
}

let input = "";
let done = false;
const finish = () => {
  if (done) return;
  done = true;
  try { run(input); } catch {}
  ensureCollector(`after-tool ${path.basename(projectDir())}`).finally(() => process.exit(0));
};
if (process.stdin.isTTY) {
  finish();
} else {
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (c) => (input += c));
  process.stdin.on("end", finish);
  setTimeout(finish, 2000);
}
