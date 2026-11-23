// 정적 빌드(out/)의 /print/[role]/ 문서를 직군별 A4 PDF로 만든다.
// 사용: npm run pdf  (next build 후 실행되며, public/resume/와 out/resume/에 같은 PDF를 쓴다)
import { createServer } from "node:http";
import { copyFile, mkdir, readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright";

const OUT = "out";
const ROLES = ["base", "frontend", "product", "fde"];
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".svg": "image/svg+xml" };

const server = createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (path.endsWith("/")) path += "index.html";
  const file = join(OUT, path);
  try {
    if ((await stat(file)).isFile()) {
      res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
      res.end(await readFile(file));
      return;
    }
  } catch {}
  res.writeHead(404).end();
});
await new Promise((r) => server.listen(0, r));
const { port } = server.address();

await mkdir(join("public", "resume"), { recursive: true });
await mkdir(join(OUT, "resume"), { recursive: true });

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const role of ROLES) {
    const file = `kimeunju-resume-${role}.pdf`;
    await page.goto(`http://localhost:${port}/print/${role}/`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: join("public", "resume", file),
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="width:100%;padding:0 15mm;font-size:7pt;color:#8a93a3;display:flex;justify-content:flex-end;font-family:Helvetica,Arial,sans-serif">
        <span><span class="pageNumber"></span> / <span class="totalPages"></span></span>
      </div>`,
    });
    await copyFile(join("public", "resume", file), join(OUT, "resume", file));
    console.log(`PDF 생성: public/resume/${file}`);
  }
} finally {
  await browser.close();
  server.close();
}
