// 정적 빌드(out/)의 /print/ 문서를 A4 PDF로 만든다.
// 사용: npm run pdf  (next build 후 실행되며, public/과 out/에 같은 PDF를 쓴다)
import { createServer } from "node:http";
import { copyFile, readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright";

const OUT = "out";
const FILE = "kimeunju-portfolio.pdf";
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

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(`http://localhost:${port}/print/`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: join("public", FILE),
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    // print.css의 zoom 값(1/0.65)과 짝을 이룬다
    scale: 0.65,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="width:100%;padding:0 16mm;font-size:7.5pt;color:#888;display:flex;justify-content:space-between;font-family:Helvetica,Arial,sans-serif">
      <span>Eunju Kim | Frontend Engineer Portfolio</span>
      <span><span class="pageNumber"></span> / <span class="totalPages"></span></span>
    </div>`,
  });
  await copyFile(join("public", FILE), join(OUT, FILE));
  console.log(`PDF 생성: public/${FILE}`);
} finally {
  await browser.close();
  server.close();
}
