// 화면 피드백 저장 서버 (로컬 전용).
// 개발 서버의 피드백 오버레이가 여기에 의견을 보내고, feedback/feedback.json에 쌓는다.
// 실행: npm run feedback  (기본 포트 3101)
import { createServer } from "node:http";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const file = join(root, "feedback", "feedback.json");
const port = Number(process.env.FEEDBACK_PORT ?? 3101);

function load() {
  if (!existsSync(file)) return [];
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return [];
  }
}

function save(items) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(items, null, 2) + "\n");
}

function send(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(body === undefined ? "" : JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve) => {
    let data = "";
    req.on("data", (c) => (data += c));
    req.on("end", () => {
      try {
        resolve(JSON.parse(data || "{}"));
      } catch {
        resolve({});
      }
    });
  });
}

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://localhost:${port}`);
  const [, base, id] = url.pathname.split("/");
  if (req.method === "OPTIONS") return send(res, 204);
  if (base !== "feedback") return send(res, 404, { error: "not found" });

  const items = load();
  if (req.method === "GET") return send(res, 200, items);

  if (req.method === "POST" && !id) {
    const b = await readBody(req);
    if (!b.comment?.trim()) return send(res, 400, { error: "comment required" });
    const item = {
      id: randomUUID().slice(0, 8),
      page: String(b.page ?? ""),
      section: String(b.section ?? ""),
      target: String(b.target ?? ""),
      selector: String(b.selector ?? ""),
      comment: b.comment.trim(),
      status: "open",
      reply: "",
      createdAt: new Date().toISOString(),
    };
    items.push(item);
    save(items);
    return send(res, 201, items);
  }

  const idx = items.findIndex((i) => i.id === id);
  if (idx < 0) return send(res, 404, { error: "unknown id" });

  if (req.method === "PATCH") {
    const b = await readBody(req);
    for (const k of ["status", "reply", "comment"]) if (typeof b[k] === "string") items[idx][k] = b[k];
    save(items);
    return send(res, 200, items);
  }
  if (req.method === "DELETE") {
    items.splice(idx, 1);
    save(items);
    return send(res, 200, items);
  }
  send(res, 405, { error: "method not allowed" });
}).listen(port, "0.0.0.0", () => {
  console.log(`피드백 서버: http://localhost:${port}/feedback  (저장 파일: ${file})`);
});
