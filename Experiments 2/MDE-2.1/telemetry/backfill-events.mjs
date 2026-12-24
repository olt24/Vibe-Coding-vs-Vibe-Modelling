// Recovers markers for sessions that ran WITHOUT the hooks, from the session transcripts.
// Usage: node telemetry/backfill-events.mjs "<transcripts dir>" "<project label>"
//   e.g. node telemetry/backfill-events.mjs "%USERPROFILE%\.claude\projects\c--...-MDE-Base---Copy" "MDE-Base - Copy"
// Safe to re-run. Sessions that already have live (hook-written) markers are skipped.
import fs from "node:fs";
import path from "node:path";
import { CENTRAL, parseJson } from "./config.mjs";
import { classifyAll } from "./events.mjs";

const args = process.argv.slice(2);
const force = args.includes("--force");
const [dir, project] = args.filter((a) => a !== "--force");
if (!dir || !project) {
  console.error('Usage: node telemetry/backfill-events.mjs "<transcripts dir>" "<project label>" [--force]');
  process.exit(1);
}
const markerFile = path.join(CENTRAL, "markers.jsonl");
fs.mkdirSync(CENTRAL, { recursive: true });
let existing = [];
try { existing = fs.readFileSync(markerFile, "utf8").split("\n").filter(Boolean).map((l) => parseJson(l)); } catch {}

// Default: only fill in the time BEFORE a session's first live (hook-written) marker.
// --force: the transcript replaces this project's live event/prompt markers too (it is the
// complete record); end-of-turn markers are kept.
const firstLive = new Map();
for (const m of existing)
  if (m.source !== "backfill" && m.project === project) {
    const t = firstLive.get(m.session);
    if (!t || m.time < t) firstLive.set(m.session, m.time);
  }
const kept = existing.filter((m) => {
  if (m.project !== project) return true;
  if (m.source === "backfill") return false;
  return !(force && m.kind !== "turn");
});

const out = [];
let nEvents = 0, nPrompts = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".jsonl"))) {
  const session = f.replace(/\.jsonl$/, "");
  const cutoff = force ? undefined : firstLive.get(session);
  for (const line of fs.readFileSync(path.join(dir, f), "utf8").split("\n").filter(Boolean)) {
    let l; try { l = JSON.parse(line); } catch { continue; }
    if (!l.timestamp || l.isSidechain) continue;
    if (cutoff && l.timestamp >= cutoff) continue;
    const c = l.message?.content;
    if (l.type === "user" && !l.isMeta) {
      const isPrompt = typeof c === "string" || (Array.isArray(c) && c.some((b) => b.type === "text") && !c.some((b) => b.type === "tool_result"));
      if (isPrompt) { out.push({ time: l.timestamp, session, project, change: "", stage: "", command: false, source: "backfill" }); nPrompts++; }
    } else if (l.type === "assistant" && Array.isArray(c)) {
      for (const b of c) {
        if (b.type !== "tool_use") continue;
        for (const ev of classifyAll(b.name, b.input)) { out.push({ kind: "event", time: l.timestamp, session, project, type: ev.type, change: ev.change, ...(ev.skill ? { skill: ev.skill } : {}), source: "backfill" }); nEvents++; }
      }
    }
  }
}
fs.writeFileSync(markerFile, [...kept, ...out].map((m) => JSON.stringify(m)).join("\n") + "\n");
console.log(`Backfilled ${nPrompts} prompt markers and ${nEvents} events for "${project}".`);
