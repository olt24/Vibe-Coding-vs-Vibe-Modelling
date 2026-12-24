// Central data folder shared by ALL project copies. Override with the TELEMETRY_DIR env var.
import path from "node:path";
import os from "node:os";

export const CENTRAL = process.env.TELEMETRY_DIR || path.join(os.homedir(), "claude-telemetry");

// The repo folder of the session. Claude's shell may have cd'd into a subfolder, so the hook's cwd
// is only the fallback.
export const projectDir = (data) => process.env.CLAUDE_PROJECT_DIR || data?.cwd || process.cwd();

// JSON.parse that tolerates a UTF-8 byte-order mark (PowerShell likes to add one).
export const parseJson = (text) => JSON.parse(String(text).replace(/^﻿/, ""));
