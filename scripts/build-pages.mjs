import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { videoReleaseTag } from "../courses.mjs";

const project = new URL("../", import.meta.url);
const output = new URL("_site/", project);
const releaseBase = `https://github.com/yazfboy/TangaiDaicuong/releases/download/${videoReleaseTag}/`;

await mkdir(output, { recursive: true });
const assets = ["styles.css", "app.mjs", "courses.mjs", "reader.mjs", "Tán gái đại cương.pdf", "vendor/pdfjs"];
await Promise.all(assets.map((asset) => cp(new URL(asset, project), new URL(asset, output), { recursive: true })));

const html = await readFile(new URL("index.html", project), "utf8");
await writeFile(new URL("index.html", output), html.replace('data-video-release=""', `data-video-release="${releaseBase}"`));
