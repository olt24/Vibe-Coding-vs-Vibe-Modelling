// Central data folder shared by ALL project copies. Override with the TELEMETRY_DIR env var.
import path from "node:path";
import os from "node:os";

export const CENTRAL = process.env.TELEMETRY_DIR || path.join(os.homedir(), "claude-telemetry");

// JSON.parse that tolerates a UTF-8 byte-order mark (PowerShell likes to add one).
export const parseJson = (text) => JSON.parse(String(text).replace(/^﻿/, ""));
