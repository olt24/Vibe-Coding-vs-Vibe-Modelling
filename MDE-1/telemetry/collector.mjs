// Minimal local OTLP/HTTP (JSON) receiver. No dependencies, Node >= 18.
// Appends every payload as one JSON line to <CENTRAL>/logs/{metrics,logs,traces}.jsonl
// Started automatically by ensure-collector.mjs (SessionStart hook).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { CENTRAL } from "./config.mjs";

const dir = path.join(CENTRAL, "logs");
fs.mkdirSync(dir, { recursive: true });
const port = Number(process.env.PORT || 4318);
const files = { "/v1/metrics": "metrics", "/v1/logs": "logs", "/v1/traces": "traces" };

http
  .createServer((req, res) => {
    const name = files[req.url?.split("?")[0]];
    if (req.method !== "POST" || !name) {
      res.writeHead(404).end();
      return;
    }
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      let body = Buffer.concat(chunks).toString("utf8");
      try {
        body = JSON.stringify(JSON.parse(body)); // one line per payload
      } catch {
        body = JSON.stringify({ unparsed: body });
      }
      fs.appendFileSync(
        path.join(dir, `${name}.jsonl`),
        `{"received":"${new Date().toISOString()}","payload":${body}}\n`
      );
      res.writeHead(200, { "content-type": "application/json" }).end("{}");
    });
  })
  .listen(port, "127.0.0.1", () =>
    console.log(`OTLP collector on http://127.0.0.1:${port} -> ${dir}`)
  );
