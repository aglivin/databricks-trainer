import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "app");
const worker = path.join(app, "sw.js");
const VERSION = /const VERSION = '([^']*)';/;

const listFiles = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith(".")) return [];
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(full) : [full];
  });

export const contentVersion = () => {
  const hash = crypto.createHash("sha256");
  const names = listFiles(app).filter((file) => file !== worker).map((file) => path.relative(app, file).split(path.sep).join("/")).sort();
  for (const name of names) {
    const content = fs.readFileSync(path.join(app, name));
    hash.update(`${name}\n${content.length}\n`).update(content);
  }
  return hash.digest("hex").slice(0, 12);
};
export const stampedVersion = () => fs.readFileSync(worker, "utf8").match(VERSION)?.[1];

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const next = contentVersion();
  const source = fs.readFileSync(worker, "utf8");
  if (!VERSION.test(source)) throw new Error("VERSION not found in app/sw.js");
  if (stampedVersion() !== next) fs.writeFileSync(worker, source.replace(VERSION, `const VERSION = '${next}';`));
  console.log(`VERSION ${next}`);
}
