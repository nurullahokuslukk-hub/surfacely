// V2 locale key-parity check (TASK-023: TR + HI + en-IN).
// Run from mockup/prototype: node tools/check_v2_locale_parity.mjs
import { build } from "esbuild";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const trPath = resolve("src/v2/i18n/tr.ts");
const hiPath = resolve("src/v2/i18n/hi.ts");
const enInPath = resolve("src/v2/i18n/enIn.ts");

const tmp = mkdtempSync(join(tmpdir(), "v2-locale-parity-"));
const entryPath = join(tmp, "entry.ts");
const outPath = join(tmp, "bundle.mjs");
writeFileSync(
  entryPath,
  `export { tr } from ${JSON.stringify(trPath)};\n` +
    `export { hi } from ${JSON.stringify(hiPath)};\n` +
    `export { enIn } from ${JSON.stringify(enInPath)};\n`,
);

await build({
  entryPoints: [entryPath],
  outfile: outPath,
  bundle: true,
  format: "esm",
  platform: "node",
  logLevel: "silent",
});

const { tr, hi, enIn } = await import(pathToFileURL(outPath).href);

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
  return keys;
}

function emptyStrings(obj, prefix = "") {
  const empties = [];
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") {
      if (value.trim() === "") empties.push(path);
    } else if (value && typeof value === "object") {
      empties.push(...emptyStrings(value, path));
    }
  }
  return empties;
}

const trKeys = flatKeys(tr);
const hiKeys = flatKeys(hi);
const enInKeys = flatKeys(enIn);
const trSet = new Set(trKeys);
const hiSet = new Set(hiKeys);
const enInSet = new Set(enInKeys);

function diff(baseSet, otherKeys, label) {
  const otherSet = new Set(otherKeys);
  const missing = [...baseSet].filter((k) => !otherSet.has(k));
  const extra = otherKeys.filter((k) => !baseSet.has(k));
  return { label, missing, extra };
}

const hiDiff = diff(trSet, hiKeys, "hi");
const enDiff = diff(trSet, enInKeys, "enIn");

const duplicateTr = trKeys.length - trSet.size;
const duplicateHi = hiKeys.length - hiSet.size;
const duplicateEnIn = enInKeys.length - enInSet.size;
const emptyTr = emptyStrings(tr);
const emptyHi = emptyStrings(hi);
const emptyEnIn = emptyStrings(enIn);

console.log(`tr=${trKeys.length}`);
console.log(`hi=${hiKeys.length}`);
console.log(`enIn=${enInKeys.length}`);
for (const d of [hiDiff, enDiff]) {
  console.log(
    `${d.label} missing=${d.missing.length}${d.missing.length ? " -> " + d.missing.join(", ") : ""}`,
  );
  console.log(
    `${d.label} extra=${d.extra.length}${d.extra.length ? " -> " + d.extra.join(", ") : ""}`,
  );
}
console.log(`empty TR=${emptyTr.length} HI=${emptyHi.length} enIn=${emptyEnIn.length}`);
console.log(`duplicate=${duplicateTr + duplicateHi + duplicateEnIn}`);

const EXPECTED_KEY_COUNT = 598; // TASK-023: + india.site hero keys + meta.nameEnIn

const ok =
  trKeys.length === EXPECTED_KEY_COUNT &&
  hiKeys.length === EXPECTED_KEY_COUNT &&
  enInKeys.length === EXPECTED_KEY_COUNT &&
  hiDiff.missing.length === 0 &&
  hiDiff.extra.length === 0 &&
  enDiff.missing.length === 0 &&
  enDiff.extra.length === 0 &&
  emptyTr.length === 0 &&
  emptyHi.length === 0 &&
  emptyEnIn.length === 0 &&
  duplicateTr === 0 &&
  duplicateHi === 0 &&
  duplicateEnIn === 0;

console.log(ok ? "PARITY: PASS" : "PARITY: FAIL");
process.exit(ok ? 0 : 1);
