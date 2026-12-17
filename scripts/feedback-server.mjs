// 화면 피드백 저장 서버 (로컬 전용).
// 개발 서버의 피드백 오버레이가 여기에 의견을 보내고, feedback/feedback.json에 쌓는다.
// 문구 수정 모드는 POST /edit 로 src 안의 같은 문구를 바꾼다.
// 실행: npm run feedback  (기본 포트 3101)
import { createServer } from "node:http";
import { mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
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

// 화면 문구 직접 수정: src 아래 .ts/.tsx에서 화면에 보이는 문장과 똑같은 글자를 찾아 바꾼다.
// 문구가 여러 조각으로 만들어졌으면 찾지 못하고, 같은 문구가 여러 곳에 있으면 all: true일 때만 모두 바꾼다.
const srcDir = join(root, "src");
const FORBIDDEN = /["`\\{}<>\n]/;

function sourceFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = join(dir, d.name);
    if (d.isDirectory()) return d.name === "feedback" ? [] : sourceFiles(p);
    return /\.tsx?$/.test(d.name) ? [p] : [];
  });
}

function countIn(text, needle) {
  let n = 0;
  for (let i = text.indexOf(needle); i >= 0; i = text.indexOf(needle, i + needle.length)) n++;
  return n;
}

async function editText(req, res) {
  const b = await readBody(req);
  const from = String(b.from ?? "").trim();
  const to = String(b.to ?? "").trim();
  if (from.length < 4) return send(res, 400, { error: "너무 짧은 문구는 바꿀 수 없습니다." });
  if (!to) return send(res, 400, { error: "바꿀 문구가 비어 있습니다." });
  if (FORBIDDEN.test(to)) return send(res, 400, { error: '큰따옴표("), 백틱, 역슬래시, 중괄호, 꺾쇠, 줄바꿈은 쓸 수 없습니다.' });
  if (from === to) return send(res, 400, { error: "바뀐 내용이 없습니다." });

  const hits = sourceFiles(srcDir)
    .map((f) => ({ f, text: readFileSync(f, "utf8") }))
    .map((x) => ({ ...x, n: countIn(x.text, from) }))
    .filter((x) => x.n > 0);
  const total = hits.reduce((s, x) => s + x.n, 0);
  const files = hits.map((x) => x.f.slice(root.length + 1));
  if (total === 0) return send(res, 404, { error: "파일에서 이 문구를 그대로 찾지 못했습니다. 여러 조각을 이어 만든 문구일 수 있습니다." });
  if (total > 1 && !b.all) return send(res, 409, { error: `같은 문구가 ${total}곳에 있습니다.`, total, files });

  for (const x of hits) writeFileSync(x.f, x.text.split(from).join(to));
  console.log(`문구 수정 ${total}곳: ${files.join(", ")}`);
  send(res, 200, { ok: true, total, files });
}

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://localhost:${port}`);
  const [, base, id] = url.pathname.split("/");
  if (req.method === "OPTIONS") return send(res, 204);
  if (base === "edit" && req.method === "POST") return editText(req, res);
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
