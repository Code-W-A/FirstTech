import { promises as fs } from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "public", "documents");
const index = {};

async function walk(dir, prefix = "") {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  await Promise.all(
    entries.map(async (e) => {
      const rel = path.join(prefix, e.name);
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        await walk(full, rel);
      } else if (e.isFile() && e.name.toLowerCase().endsWith(".pdf")) {
        const folder = prefix.replace(/\\/g, "/");
        index[folder] ||= [];
        index[folder].push(e.name);
      }
    }),
  );
}

await walk(root);
await fs.writeFile(
  path.join(process.cwd(), "public", "documents-index.json"),
  JSON.stringify(index, null, 2),
);
console.log("✓ documents-index.json generated");
