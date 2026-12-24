// Recognises OpenSpec lifecycle events in a tool call. Shared by the PostToolUse hook
// (mark-event.mjs) and the transcript backfill (backfill-events.mjs).
//   openspec new change <name>         -> { type: "start",   change }   (propose begins)
//   tasks.md written (Write/Edit tool, or shell redirect / heredoc)
//                                      -> { type: "tasks",   change }   (planning done, apply begins)
//   openspec archive <name>            -> { type: "archive", change }   (archive begins)
//   openspec validate <name>           -> { type: "validate", change }
//   Skill tool, skill "openspec-..."   -> { type: "skill", skill }      (explore, update, verify, ...)
// change may be "" for a shell-written tasks.md whose path has no change name;
// summarize.mjs then uses the change of the previous event in the session.
//
// Shell commands only count when `openspec ...` is actually RUN: at the start of the command or
// after ; && | ( or a newline. Text inside quotes (echo, printf, grep patterns) and the bodies
// of heredocs (documentation being written) do not count.
const POS = String.raw`(?:^|[;&|(\n])\s*(?:\w+=\S*\s+)*`;
const NAME = String.raw`(?:--?\S+\s+)*["']?([a-z0-9][a-z0-9-]*)(?=[\s"']|$)`;
const START = new RegExp(POS + String.raw`openspec\s+new\s+change\s+` + NAME);
const ARCHIVE = new RegExp(POS + String.raw`openspec\s+archive\s+` + NAME);
const VALIDATE = new RegExp(POS + String.raw`openspec\s+validate\s+` + NAME);
const TASKS_PATH = /openspec[\\/]+changes[\\/]+([^\\/]+)[\\/]+tasks\.md$/i;
const TASKS_SHELL = /(?:>|\btee\s+(?:-a\s+)?)\s*["']?[^\s"'<>|;&]*tasks\.md/;
const CHANGE_IN_PATH = /openspec[\\/]+changes[\\/]+([a-z0-9][a-z0-9-]*)/;

// drop heredoc bodies (keeps the `cat > tasks.md <<'EOF'` line itself)
const stripHeredocs = (s) => s.replace(/<<-?\s*(['"]?)(\w+)\1[^\n]*\n[\s\S]*?\n[ \t]*\2(?=\s|$)/g, "<<$2");

// All lifecycle events of one tool call, in the order they appear in the command.
export function classifyAll(toolName, input) {
  if (!input || typeof input !== "object") return [];
  // Claude invoking an OpenSpec skill itself (explore, update, verify, ...)
  if (toolName === "Skill" && typeof input.skill === "string" && /openspec/i.test(input.skill)) {
    return [{ type: "skill", skill: input.skill, change: "" }];
  }
  if ((toolName === "Bash" || toolName === "PowerShell") && typeof input.command === "string") {
    const cmd = stripHeredocs(input.command);
    const found = [];
    const s = START.exec(cmd);
    if (s) found.push({ type: "start", change: s[1], at: s.index });
    const a = ARCHIVE.exec(cmd);
    if (a) found.push({ type: "archive", change: a[1], at: a.index });
    const v = VALIDATE.exec(cmd);
    if (v) found.push({ type: "validate", change: v[1], at: v.index });
    const t = TASKS_SHELL.exec(cmd);
    if (t) {
      const c = CHANGE_IN_PATH.exec(input.command);
      found.push({ type: "tasks", change: c && c[1] !== "archive" ? c[1] : "", at: t.index });
    }
    found.sort((x, y) => x.at - y.at);
    return found.map((f) => ({ type: f.type, change: f.change }));
  }
  if ((toolName === "Write" || toolName === "Edit") && typeof input.file_path === "string") {
    const m = TASKS_PATH.exec(input.file_path);
    if (m && m[1] !== "archive") return [{ type: "tasks", change: m[1] }];
  }
  return [];
}

// The last event of a call (kept for simple callers).
export function classify(toolName, input) {
  const all = classifyAll(toolName, input);
  return all.length ? all[all.length - 1] : null;
}
