// One-off generator: V2_COPY_CONTRACT.md → tr/hi nested objects
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const contractPath = resolve("V2_COPY_CONTRACT.md");
const text = readFileSync(contractPath, "utf8");

const rows = [];
for (const line of text.split("\n")) {
  const m = line.match(/^\| `([^`]+)` \| (.+) \| (.+) \|$/);
  if (!m) continue;
  rows.push({ key: m[1], tr: m[2].trim(), hi: m[3].trim() });
}

function nest(keys, field) {
  const root = {};
  for (const row of keys) {
    const parts = row.key.split(".");
    let cur = root;
    for (let i = 0; i < parts.length - 1; i++) {
      const p = parts[i];
      cur[p] ??= {};
      cur = cur[p];
    }
    cur[parts[parts.length - 1]] = row[field];
  }
  return root;
}

const trObj = nest(rows, "tr");
const hiObj = nest(rows, "hi");

function serializeValue(value, indent) {
  if (typeof value === "string") {
    return JSON.stringify(value);
  }
  return serialize(value, indent);
}

function serialize(obj, indent = 0) {
  const pad = "  ".repeat(indent);
  const entries = Object.entries(obj);
  const lines = entries.map(([k, v]) => {
    const key = /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(k) ? k : JSON.stringify(k);
    return `${pad}  ${key}: ${serializeValue(v, indent + 1)},`;
  });
  return `{\n${lines.join("\n")}\n${pad}}`;
}

const trTs = `// V2 dictionary — canonical Turkish (${rows.length} keys from V2_COPY_CONTRACT).\nexport type V2Dictionary = typeof tr;\n\nexport const tr = ${serialize(trObj)};\n`;
const hiTs = `import type { V2Dictionary } from "./tr";\n\n// V2 dictionary — natural Hindi (Devanagari), shape-locked to tr.\nexport const hi: V2Dictionary = ${serialize(hiObj)};\n`;

writeFileSync(resolve("src/v2/i18n/tr.ts"), trTs);
writeFileSync(resolve("src/v2/i18n/hi.ts"), hiTs);
console.log(`Generated ${rows.length} keys`);
