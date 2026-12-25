import { readFile, writeFile } from "node:fs/promises";
import MarkdownIt from "markdown-it";

const markdown = new MarkdownIt({ linkify: true });
const source = await readFile(new URL("../README.md", import.meta.url), "utf8");
await writeFile(new URL("../public/readme.html", import.meta.url), markdown.render(source));
