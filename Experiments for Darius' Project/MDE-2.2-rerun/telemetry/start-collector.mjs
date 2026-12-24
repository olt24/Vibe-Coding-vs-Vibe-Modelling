// Starts the shared collector if nothing is listening. Called by the hooks, so a collector that
// was killed comes back at the next prompt or tool call.
// The collector runs from <CENTRAL>/bin, NOT from the repo folder: otherwise a cleanup command such
// as "stop every node process whose command line mentions <repo folder>" kills it too.
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { CENTRAL } from "./config.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.TELEMETRY_PORT || 4318);

function start(reason) {
  const bin = path.join(CENTRAL, "bin");
  fs.mkdirSync(bin, { recursive: true });
  for (const f of ["collector.mjs", "config.mjs"]) fs.copyFileSync(path.join(here, f), path.join(bin, f));
  spawn(process.execPath, [path.join(bin, "collector.mjs")], {
    cwd: CENTRAL,
    env: { ...process.env, PORT: String(port) },
    detached: true,
    stdio: "ignore",
    windowsHide: true,
  }).unref();
  fs.appendFileSync(path.join(CENTRAL, "collector-starts.log"), `${new Date().toISOString()} ${reason}\n`);
}

export function ensureCollector(reason) {
  return new Promise((resolve) => {
    const s = net.connect(port, "127.0.0.1");
    const done = () => { s.destroy(); resolve(); };
    s.on("connect", done); // already running
    s.on("error", () => {
      try { start(reason); } catch {}
      done();
    });
    s.setTimeout(1000, done);
  });
}
