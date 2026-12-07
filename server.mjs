import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { pipeline } from "node:stream/promises";
import { courses } from "./courses.mjs";

const pdfFile = "Tán gái đại cương.pdf";
const files = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/styles.css", ["styles.css", "text/css; charset=utf-8"]],
  ["/app.mjs", ["app.mjs", "text/javascript; charset=utf-8"]],
  ["/courses.mjs", ["courses.mjs", "text/javascript; charset=utf-8"]],
  ["/reader.mjs", ["reader.mjs", "text/javascript; charset=utf-8"]],
  ["/vendor/pdfjs/pdf.min.mjs", ["vendor/pdfjs/pdf.min.mjs", "text/javascript; charset=utf-8"]],
  ["/vendor/pdfjs/pdf.worker.min.mjs", ["vendor/pdfjs/pdf.worker.min.mjs", "text/javascript; charset=utf-8"]],
  ["/" + encodeURIComponent(pdfFile), [pdfFile, "application/pdf"]],
]);

for (const { lessons } of courses) {
  for (const { url, source } of lessons) {
    files.set(url, [source, "video/mp4"]);
  }
}

function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!match || (!match[1] && !match[2]) || size === 0) return null;

  const [, first, last] = match;
  const start = first ? Number(first) : Math.max(0, size - Number(last));
  const end = first && last ? Math.min(Number(last), size - 1) : size - 1;
  return start <= end ? { start, end } : null;
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  const file = files.get(request.url.split("?")[0]);
  if (!file) {
    response.writeHead(404).end();
    return;
  }

  const [path, type] = file;
  const url = new URL(path, import.meta.url);
  try {
    const { size } = await stat(url);
    const headers = { "Content-Type": type, "Content-Length": size };
    let range;

    if (type === "video/mp4") {
      headers["Accept-Ranges"] = "bytes";
      if (request.headers.range) {
        range = parseRange(request.headers.range, size);
        if (!range) {
          response.writeHead(416, { "Content-Range": `bytes */${size}` }).end();
          return;
        }

        headers["Content-Range"] = `bytes ${range.start}-${range.end}/${size}`;
        headers["Content-Length"] = range.end - range.start + 1;
      }
    }

    response.writeHead(range ? 206 : 200, headers);
    if (request.method === "HEAD") {
      response.end();
      return;
    }

    await pipeline(createReadStream(url, range), response);
  } catch (error) {
    if (!response.headersSent) {
      response.writeHead(error.code === "ENOENT" ? 404 : 500).end();
    } else if (!response.destroyed) {
      response.destroy();
    }
  }
});

const port = process.env.PORT || 8080;
server.listen(Number(port), "127.0.0.1", () => {
  console.log(`Tán Gái Đại Cương · http://127.0.0.1:${server.address().port}`);
});
