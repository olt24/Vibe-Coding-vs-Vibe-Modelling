// Turns the central raw log into one CSV per session (one row per model call).
// Usage: node telemetry/summarize.mjs [--quiet]
// Output (in the central folder, default ~\claude-telemetry):
//   export/sessions/<project>__<time>_<session>.csv   one file per session
//   export/all_sessions.csv                           everything combined
// "project" = name of the repo folder the session ran in (from registry.json).
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { CENTRAL, parseJson } from "./config.mjs";
import { transcriptHints } from "./hints.mjs";

const quiet = process.argv.includes("--quiet");
const src = path.join(CENTRAL, "logs", "logs.jsonl");
const outDir = path.join(CENTRAL, "export");
if (!fs.existsSync(src)) {
  if (!quiet) console.log(`No log yet at ${src}`);
  process.exit(0);
}
let registry = {};
try { registry = parseJson(fs.readFileSync(path.join(CENTRAL, "registry.json"), "utf8")); } catch {}

// Markers (one per prompt, written by mark-prompt.mjs): which change/stage was current.
let markers = [];
try {
  markers = fs.readFileSync(path.join(CENTRAL, "markers.jsonl"), "utf8")
    .split("\n").filter(Boolean).map((l) => parseJson(l));
} catch {}
markers.sort((a, b) => String(a.time).localeCompare(String(b.time)));
// ---- Labelling: which change / stage does a model call belong to? ----
// Per session the markers form windows, one per user prompt. Inside a window the EVENTS are
// the boundaries; the latest event before a call decides its (change, stage):
//   openspec new change X  -> X propose        tasks.md written      -> X apply
//   openspec validate X    -> X validate       openspec archive X    -> X archive
//   an openspec skill (Skill tool call, or a typed /openspec-... command)
//                          -> explore / update / sync / verify / apply / propose / archive
// Rules for what has no event of its own:
//  * calls before a window's first event: reading the plan before `openspec new change X` counts
//    for X's propose (look-ahead); otherwise they continue the label carried over from before.
//  * a window without events: end-of-turn repo inference (Stop hook), else the carried label.
//  * the carried label is cleared by an archive (later free prompts are "(none)") and is not
//    changed by a validate (fixes after a validate go back to the stage before it).
//  * an event without a change name (explore before a change exists, shell-written tasks.md)
//    takes the open change, or else the next change that starts.
//    An explore after an archive step, or one leading into `openspec new change X`, goes to the next change.
const NONE = { change: "", stage: "" };
const STAGE_WORDS = [[/explore|onboard/, "explore"], [/verify/, "verify"], [/validate/, "validate"], [/update/, "update"],
  [/sync/, "sync"], [/archive/, "archive"], [/apply/, "apply"], [/propose|new|continue|ff/, "propose"]];
const wordStage = (w) => { for (const [re, s] of STAGE_WORDS) if (re.test(String(w))) return s; return ""; };
const EVENT_STAGE = { start: "propose", tasks: "apply", archive: "archive", validate: "validate" };
const eventStage = (e) => e.type === "skill" ? wordStage(e.skill) : e.type === "cmd" ? wordStage(e.stage) : EVENT_STAGE[e.type];
const markersBySession = {};
for (const m of markers) (markersBySession[m.session] ??= []).push(m);
const timelines = {};
const FOLDED = new Set(); // planned changes that absorbed a fix-... change

function buildTimeline(session) {
  const wins = [{ start: "", prompt: undefined, events: [], turn: undefined }];
  for (const m of markersBySession[session] ?? []) {
    const w = wins[wins.length - 1];
    if (m.kind === "event") w.events.push({ ...m });
    else if (m.kind === "turn") w.turn = m;
    else {
      const nw = { start: m.time, prompt: m, events: [], turn: undefined };
      if (m.command && m.stage) { // a typed /openspec-... command counts as an event at prompt time
        nw.events.push({ kind: "event", type: "cmd", stage: m.stage, time: m.time, change: m.change && m.change !== "(unnamed)" ? m.change : "" });
      }
      wins.push(nw);
    }
  }
  // fill missing change names: forward from the open change, then backward from the next one
  const flat = wins.flatMap((w) => w.events);
  // `openspec validate` also takes things that are not changes, and the next word of a shell command
  // can be read as a name (openspec, echo, diff). A one-word name that no other event knows is ignored.
  // A tasks.md event without a name (shell-written, relative path) takes the first change the session's
  // transcript touches from just before it on (propose writes the change's files right around it).
  if (flat.some((e) => e.type === "tasks" && !e.change)) {
    const hints = transcriptHints(session);
    for (const e of flat) {
      if (e.type !== "tasks" || e.change) continue;
      const from = new Date(new Date(e.time).getTime() - 60000).toISOString();
      e.change = hints.find((h) => h.time >= from)?.change ?? "";
    }
  }
  const known = new Set(flat.filter((e) => e.type !== "validate" && e.change).map((e) => e.change));
  for (const e of flat) if (e.type === "validate" && !e.change.includes("-") && !known.has(e.change)) e.change = "";
  // After an archive step (the `openspec archive` command or the archive skill; a change can also be
  // archived by moving its folder) an explore no longer belongs to the archived change.
  let open = "";
  let archiving = false;
  for (const e of flat) {
    const stage = eventStage(e);
    if (stage === "explore" && archiving) open = "";
    if (e.change) { if (e.change !== open) archiving = false; open = e.change; }
    else if (stage !== "propose") e.change = open;
    if (stage === "archive") archiving = true;
    if (e.type === "archive") open = "";
  }
  // An explore that leads into a new change (only explore / propose steps between it and
  // `openspec new change X`) belongs to X. This does not depend on how the change before was
  // archived: by command, by skill, or by moving its folder.
  flat.forEach((e, i) => {
    if (eventStage(e) !== "explore") return;
    const after = flat.slice(i + 1).find((x) => !(x.type !== "start" && ["explore", "propose"].includes(eventStage(x))));
    if (after?.type === "start") e.change = after.change;
  });
  let next = "";
  for (let i = flat.length - 1; i >= 0; i--) { if (flat[i].change) next = flat[i].change; else flat[i].change = next; }

  // Rework changes (fix-...) are folded into the planned step they repair: the last non-fix change before them.
  let parent = "";
  for (const e of flat) {
    if (!e.change) continue;
    if (!/^fix-/.test(e.change)) parent = e.change;
    else if (parent) { FOLDED.add(parent); e.change = parent; }
  }

  let carry = NONE;
  for (const w of wins) {
    const evs = w.events;
    if (evs.length === 0) {
      const base = w.turn?.change ? { change: w.turn.change, stage: w.turn.stage } : carry;
      w.at = () => base;
      carry = base.stage === "archive" ? NONE : base;
      continue;
    }
    const first = evs[0];
    const pre = first.type === "start" ? { change: first.change, stage: "propose" }
      : first.type === "cmd" || first.type === "skill" ? { change: first.change, stage: eventStage(first) }
      : carry.change && carry.change === first.change ? carry
      : { change: first.change, stage: first.type === "tasks" ? "propose" : "apply" };
    w.at = (t) => {
      let last;
      for (const e of evs) { if (e.time <= t) last = e; else break; }
      return last ? { change: last.change, stage: eventStage(last) } : pre;
    };
    const le = [...evs].reverse().find((e) => e.type !== "validate");
    if (le) carry = le.type === "archive" ? NONE : { change: le.change, stage: eventStage(le) };
  }
  return wins;
}

const markerFor = (session, time) => {
  const wins = (timelines[session] ??= buildTimeline(session));
  let w = wins[0];
  for (const x of wins) { if (x.start <= time) w = x; else break; }
  return w.at(time);
};

const val = (v) => v?.stringValue ?? (v?.intValue !== undefined ? Number(v.intValue) : v?.doubleValue ?? v?.boolValue ?? "");

const rows = new Map(); // request_id -> row (dedupes repeated exports)
for (const line of fs.readFileSync(src, "utf8").split("\n").filter(Boolean)) {
  const { payload } = JSON.parse(line);
  for (const rl of payload.resourceLogs ?? [])
    for (const sl of rl.scopeLogs ?? [])
      for (const lr of sl.logRecords ?? []) {
        const a = Object.fromEntries((lr.attributes ?? []).map((x) => [x.key, val(x.value)]));
        if (a["event.name"] !== "api_request") continue;
        const reg = registry[a["session.id"]] ?? {};
        const mk = markerFor(a["session.id"], a["event.timestamp"]) ?? {};
        rows.set(a.request_id || `${a["session.id"]}-${a["event.sequence"]}`, {
          time: a["event.timestamp"],
          project: reg.project ?? "unregistered",
          change: mk.change || "(none)",
          stage: mk.stage || "(none)",
          phase: reg.phase ?? "",
          session: a["session.id"],
          prompt: a["prompt.id"],
          model: a.model,
          input_tokens: a.input_tokens ?? 0,
          output_tokens: a.output_tokens ?? 0,
          cache_creation_tokens: a.cache_creation_tokens ?? 0,
          cache_read_tokens: a.cache_read_tokens ?? 0,
          headline_tokens: (a.input_tokens ?? 0) + (a.output_tokens ?? 0) + (a.cache_creation_tokens ?? 0),
          cost_usd_estimate: a.cost_usd ?? 0,
          duration_ms: a.duration_ms ?? 0,
        });
      }
}

// ---- Sanity check: one change should have ONE explore/propose -> archive cycle. A change that restarts
// after its archive/sync means several changes were merged into one name (a change name was not recorded).
const warnings = [];
{
  const bySess = {};
  for (const r of [...rows.values()].sort((x, y) => String(x.time).localeCompare(String(y.time)))) (bySess[r.session] ??= []).push(r);
  const cycles = {};
  for (const list of Object.values(bySess)) {
    let prev = null;
    for (const r of list) {
      if (r.change !== "(none)" && !FOLDED.has(r.change) && prev && prev.change === r.change && ["archive", "sync"].includes(prev.stage) && ["explore", "propose", "apply"].includes(r.stage)) {
        const k = `${r.project} | ${r.change}`;
        cycles[k] = (cycles[k] ?? 1) + 1;
      }
      prev = r;
    }
  }
  for (const [k, n] of Object.entries(cycles))
    warnings.push(`${k}: ${n} explore->archive cycles under one name (several changes merged? a name was not recorded)`);
}
const data = [...rows.values()].sort((x, y) => String(x.time).localeCompare(String(y.time)));
const cols = Object.keys(data[0] ?? { time: 0 });
const toCsv = (list) => [cols.join(","), ...list.map((r) => cols.map((c) => r[c]).join(","))].join("\n");

const sessDir = path.join(outDir, "sessions");
// Writes that survive a locked file (e.g. the CSV is open in Excel): retry, then warn and go on.
const locked = [];
const safeWrite = (file, text) => {
  for (let i = 0; i < 3; i++) {
    try { fs.writeFileSync(file, text); return; }
    catch (e) {
      if (!["EBUSY", "EPERM", "EACCES"].includes(e.code)) throw e;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 200);
    }
  }
  locked.push(path.basename(file));
};
try { fs.rmSync(sessDir, { recursive: true, force: true }); } catch {}
fs.mkdirSync(sessDir, { recursive: true });
const bySession = {};
for (const r of data) (bySession[r.session] ??= []).push(r);
for (const [id, list] of Object.entries(bySession)) {
  const stamp = String(list[0].time).slice(0, 19).replace(/:/g, "-");
  safeWrite(path.join(sessDir, `${list[0].project}__${stamp}_${String(id).slice(0, 8)}.csv`), toCsv(list));
}
safeWrite(path.join(outDir, "all_sessions.csv"), toCsv(data));

const total = (list) => {
  const t = { calls: list.length, input: 0, output: 0, cache_create: 0, cache_read: 0, headline: 0, cost: 0 };
  for (const r of list) {
    t.input += r.input_tokens; t.output += r.output_tokens;
    t.cache_create += r.cache_creation_tokens; t.cache_read += r.cache_read_tokens;
    t.headline += r.headline_tokens;
    t.cost += r.cost_usd_estimate;
  }
  t.cost = +t.cost.toFixed(3);
  return t;
};
const groupBy = (keyFn) => {
  const g = {};
  for (const r of data) (g[keyFn(r)] ??= []).push(r);
  return Object.fromEntries(Object.entries(g).map(([k, v]) => [k, total(v)]));
};

// Per feature table: one row per project + change + stage
{
  const g = {};
  for (const r of data) (g[`${r.project}\u0000${r.change}\u0000${r.stage}`] ??= []).push(r);
  const head = "project,change,stage,calls,input_tokens,output_tokens,cache_creation_tokens,cache_read_tokens,headline_tokens,cost_usd_estimate";
  const lines = Object.entries(g).map(([k, v]) => {
    const [project, change, stage] = k.split("\u0000");
    const t = total(v);
    return [project, change, stage, t.calls, t.input, t.output, t.cache_create, t.cache_read, t.headline, t.cost].join(",");
  });
  safeWrite(path.join(outDir, "per_change.csv"), [head, ...lines].join("\n"));
}

// ---- Reconciliation: transcripts record every model response, even when the collector was down.
// Calls found there but not in the log are added in export/recovered/ ONLY; the files above stay
// pure telemetry. Recovered rows have source=recovered, no duration, and a cost fitted from the
// logged calls of the same model.
// Skipped with --quiet: reading every transcript is too slow for the SessionEnd hook.
if (!quiet) {
  function findTranscripts(dir) {
    try {
      return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
        const p = path.join(dir, e.name);
        return e.isDirectory() ? findTranscripts(p) : e.name.endsWith(".jsonl") ? [p] : [];
      });
    } catch { return []; }
  }
  const found = new Map(); // request_id -> usage
  for (const root of [path.join(CENTRAL, "transcripts"), path.join(os.homedir(), ".claude", "projects")])
    for (const file of findTranscripts(root))
      for (const line of fs.readFileSync(file, "utf8").split("\n")) {
        if (!line.includes('"requestId"')) continue;
        let j; try { j = JSON.parse(line); } catch { continue; }
        const u = j.message?.usage;
        if (j.type !== "assistant" || !u || !j.requestId || j.message.model === "<synthetic>" || !registry[j.sessionId]) continue;
        const old = found.get(j.requestId);
        if (!old || old.time <= j.timestamp) found.set(j.requestId, { time: j.timestamp, session: j.sessionId, model: j.message.model, u });
      }

  const TOKENS = ["input_tokens", "output_tokens", "cache_creation_tokens", "cache_read_tokens"];
  function fitPrices(list) { // least squares: cost = sum(price * tokens)
    if (list.length < 10) return null;
    const A = TOKENS.map((a) => [...TOKENS.map((b) => list.reduce((t, r) => t + r[a] * r[b], 0)), list.reduce((t, r) => t + r[a] * r.cost_usd_estimate, 0)]);
    for (let i = 0; i < 4; i++) {
      if (!A[i][i]) return null;
      for (let k = 0; k < 4; k++) if (k !== i) { const f = A[k][i] / A[i][i]; A[k] = A[k].map((v, c) => v - f * A[i][c]); }
    }
    return A.map((row, i) => row[4] / row[i]);
  }
  const prices = {};
  const recovered = [];
  for (const [id, c] of found) {
    if (rows.has(id)) continue;
    const mk = markerFor(c.session, c.time) ?? {};
    const r = {
      time: c.time, project: registry[c.session].project, change: mk.change || "(none)", stage: mk.stage || "(none)",
      phase: registry[c.session].phase ?? "", session: c.session, prompt: "", model: c.model,
      input_tokens: c.u.input_tokens ?? 0, output_tokens: c.u.output_tokens ?? 0,
      cache_creation_tokens: c.u.cache_creation_input_tokens ?? 0, cache_read_tokens: c.u.cache_read_input_tokens ?? 0,
    };
    r.headline_tokens = r.input_tokens + r.output_tokens + r.cache_creation_tokens;
    const p = (prices[c.model] ??= fitPrices(data.filter((x) => x.model === c.model)));
    r.cost_usd_estimate = p ? +TOKENS.reduce((t, k, i) => t + p[i] * r[k], 0).toFixed(6) : 0;
    r.duration_ms = "";
    r.source = "recovered";
    recovered.push(r);
  }
  const merged = [...data.map((r) => ({ ...r, source: "telemetry" })), ...recovered].sort((x, y) => String(x.time).localeCompare(String(y.time)));
  const recDir = path.join(outDir, "recovered");
  fs.mkdirSync(recDir, { recursive: true });
  const recCols = [...cols, "source"];
  safeWrite(path.join(recDir, "all_sessions.csv"), [recCols.join(","), ...merged.map((r) => recCols.map((c) => r[c]).join(","))].join("\n"));
  {
    const g = {};
    for (const r of merged) (g[`${r.project}\u0000${r.change}\u0000${r.stage}`] ??= []).push(r);
    const head = "project,change,stage,calls,recovered_calls,input_tokens,output_tokens,cache_creation_tokens,cache_read_tokens,headline_tokens,cost_usd_estimate";
    const lines = Object.entries(g).map(([k, v]) => {
      const t = total(v);
      return [...k.split("\u0000"), t.calls, v.filter((r) => r.source === "recovered").length, t.input, t.output, t.cache_create, t.cache_read, t.headline, t.cost].join(",");
    });
    safeWrite(path.join(recDir, "per_change.csv"), [head, ...lines].join("\n"));
  }
  {
    const g = {};
    for (const r of recovered) (g[r.project] ??= []).push(r);
    console.log("\nCALLS MISSING FROM TELEMETRY (recovered from transcripts)");
    if (recovered.length) console.table(Object.fromEntries(Object.entries(g).map(([k, v]) => [k, total(v)])));
    else console.log("none");
    console.log(`Wrote ${recDir}`);
  }
}

safeWrite(path.join(outDir, "warnings.txt"), warnings.join("\n"));
if (warnings.length && !quiet) console.warn("\nWARNING: change labels look wrong:\n  " + warnings.join("\n  "));
if (locked.length) console.warn(`\nWARNING: could not update (file open in Excel?): ${locked.join(", ")}. Close it and run again.`);
if (!quiet) {
  console.log("\nPER FEATURE (change / stage)"); console.table(groupBy((r) => `${r.project} | ${r.change} | ${r.stage}`));
  console.log("\nPER PROJECT / PHASE"); console.table(groupBy((r) => `${r.project} ${r.phase}`.trim()));
  console.log("\nPER SESSION"); console.table(groupBy((r) => `${r.project} ${String(r.session).slice(0, 8)}`));
  console.log(`\nWrote ${Object.keys(bySession).length} session CSV(s) to ${sessDir}\nand ${path.join(outDir, "all_sessions.csv")}`);
}
