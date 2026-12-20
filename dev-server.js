// 로컬 테스트용 서버 (Vercel에 배포할 때는 쓰이지 않아요)
// 실행: npm run dev  →  http://localhost:3000
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import * as quote from "./api/quote.js";

const PORT = Number(process.env.PORT) || 3000;

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (url.pathname === "/api/quote") {
    const handler = quote[req.method] || quote.GET;
    const response = await handler(new Request(url, { method: req.method }));
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(await response.text());
    return;
  }

  if (url.pathname === "/" || url.pathname === "/index.html") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(await readFile(new URL("./index.html", import.meta.url)));
    return;
  }

  res.writeHead(404).end("Not found");
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
