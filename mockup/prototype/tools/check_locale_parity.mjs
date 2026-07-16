// Runtime locale key-parity + empty-text check (TASK-006, Phase 3).
//
// The TypeScript compiler already enforces parity (`hi: Dictionary`), but this
// script produces independent evidence: it bundles the two dictionaries, deep-
// compares their key sets, and asserts that no string value is empty (i.e. there
// is no missing/fallback copy). Exit code 0 = pass, 1 = fail.
//
// Run from mockup/prototype:  node tools/check_locale_parity.mjs
import { build } from "esbuild";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const trPath = resolve("src/i18n/tr.ts");
const hiPath = resolve("src/i18n/hi.ts");

const tmp = mkdtempSync(join(tmpdir(), "locale-parity-"));
const entryPath = join(tmp, "entry.ts");
const outPath = join(tmp, "bundle.mjs");
writeFileSync(
  entryPath,
  `export { tr } from ${JSON.stringify(trPath)};\n` +
    `export { hi } from ${JSON.stringify(hiPath)};\n`,
);

await build({
  entryPoints: [entryPath],
  outfile: outPath,
  bundle: true,
  format: "esm",
  platform: "node",
  logLevel: "silent",
});

const { tr, hi } = await import(pathToFileURL(outPath).href);

function flatKeys(obj, prefix = "") {
  const keys = [];
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (Array.isArray(value)) {
      keys.push(`${path}[]`);
    } else if (value && typeof value === "object") {
      keys.push(...flatKeys(value, path));
    } else {
      keys.push(path);
    }
  }
  return keys.sort();
}

function emptyStrings(obj, prefix = "") {
  const empties = [];
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") {
      if (value.trim() === "") empties.push(path);
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (typeof item !== "string" || item.trim() === "") {
          empties.push(`${path}[${index}]`);
        }
      });
    } else if (value && typeof value === "object") {
      empties.push(...emptyStrings(value, path));
    }
  }
  return empties;
}

const trKeys = flatKeys(tr);
const hiKeys = flatKeys(hi);
const missingInHi = trKeys.filter((k) => !hiKeys.includes(k));
const extraInHi = hiKeys.filter((k) => !trKeys.includes(k));
const emptyTr = emptyStrings(tr);
const emptyHi = emptyStrings(hi);

console.log(`tr keys: ${trKeys.length}`);
console.log(`hi keys: ${hiKeys.length}`);
console.log(`missing in hi: ${missingInHi.length}${missingInHi.length ? " -> " + missingInHi.join(", ") : ""}`);
console.log(`extra in hi:   ${extraInHi.length}${extraInHi.length ? " -> " + extraInHi.join(", ") : ""}`);
console.log(`empty/fallback tr: ${emptyTr.length}`);
console.log(`empty/fallback hi: ${emptyHi.length}`);

const ok =
  trKeys.length === hiKeys.length &&
  missingInHi.length === 0 &&
  extraInHi.length === 0 &&
  emptyTr.length === 0 &&
  emptyHi.length === 0;

console.log(ok ? "PARITY: PASS" : "PARITY: FAIL");
process.exit(ok ? 0 : 1);
