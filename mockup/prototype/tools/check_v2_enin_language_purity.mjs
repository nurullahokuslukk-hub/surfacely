// Fail if en-IN (enIn) locale leaf strings contain Turkish UI copy (TASK-025).
// Run from mockup/prototype: node tools/check_v2_enin_language_purity.mjs
import { build } from "esbuild";
import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { classifyTurkishLeak } from "./enin_language_rules.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const prototypeRoot = resolve(__dirname, "..");
const FIXTURE_ROOT = join(prototypeRoot, "tools/fixtures/enin_language_purity");

function flatLeaves(obj, prefix = "") {
  const out = [];
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") out.push({ path, value });
    else if (value && typeof value === "object" && !Array.isArray(value)) {
      out.push(...flatLeaves(value, path));
    }
  }
  return out;
}

function flatMap(obj, prefix = "", acc = {}) {
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") acc[path] = value;
    else if (value && typeof value === "object" && !Array.isArray(value)) {
      flatMap(value, path, acc);
    }
  }
  return acc;
}

function findViolations(enObj, trObj) {
  const trMap = trObj ? flatMap(trObj) : {};
  const hits = [];
  for (const { path, value } of flatLeaves(enObj)) {
    const leak = classifyTurkishLeak(value, trMap[path]);
    if (leak) hits.push({ path, ...leak });
  }
  return hits;
}

async function loadLocales() {
  const enInPath = join(prototypeRoot, "src/v2/i18n/enIn.ts");
  const trPath = join(prototypeRoot, "src/v2/i18n/tr.ts");
  const tmp = mkdtempSync(join(tmpdir(), "enin-purity-"));
  const entryPath = join(tmp, "entry.ts");
  const outPath = join(tmp, "bundle.mjs");
  writeFileSync(
    entryPath,
    `export { enIn } from ${JSON.stringify(enInPath)};\n` +
      `export { tr } from ${JSON.stringify(trPath)};\n`,
  );
  await build({
    entryPoints: [entryPath],
    outfile: outPath,
    bundle: true,
    format: "esm",
    platform: "node",
    logLevel: "silent",
  });
  return import(pathToFileURL(outPath).href);
}

function runFixtures() {
  const fixtures = [
    { file: "fail_turkish_diacritic.json", expectFail: true },
    { file: "fail_turkish_phrase_without_diacritic.json", expectFail: true },
    { file: "fail_mixed_english_turkish.json", expectFail: true },
    { file: "fail_hidden_nested_value.json", expectFail: true },
    { file: "fail_hemen_basla.json", expectFail: true },
    { file: "fail_fiyatlari_gor.json", expectFail: true },
    { file: "fail_nasil_calisir.json", expectFail: true },
    { file: "fail_daha_fazla_bilgi.json", expectFail: true },
    { file: "fail_hesap_olmadan_dene.json", expectFail: true },
    { file: "pass_indian_english.json", expectFail: false },
    { file: "pass_allowed_brand_and_product_terms.json", expectFail: false },
  ];

  const results = [];
  for (const fx of fixtures) {
    const text = readFileSync(join(FIXTURE_ROOT, fx.file), "utf8");
    const obj = JSON.parse(text);
    // Fixtures are scanned without TR counterpart unless nested under matching keys.
    const hits = findViolations(obj, null);
    const failed = hits.length > 0;
    const ok = fx.expectFail ? failed : !failed;
    results.push({
      file: fx.file,
      expectFail: fx.expectFail,
      hits: hits.length,
      ok,
      detail: hits[0],
    });
  }
  return results;
}

const { enIn, tr } = await loadLocales();
const liveHits = findViolations(enIn, tr);
const fixtureResults = runFixtures();
const fixtureFails = fixtureResults.filter((r) => !r.ok);

console.log(`enIn_leaves=${flatLeaves(enIn).length}`);
console.log(`live_violations=${liveHits.length}`);
for (const h of liveHits.slice(0, 40)) {
  console.log(`  ${h.path} [${h.reason}] ${h.excerpt}`);
}

console.log(
  `ENIN_PURITY_FIXTURES: ${fixtureFails.length === 0 ? "PASS" : "FAIL"} (${fixtureResults.length})`,
);
for (const r of fixtureResults) {
  console.log(
    `  ${r.file}: ${r.expectFail ? "FAIL expected" : "PASS expected"} — ${r.ok ? "ok" : `BAD hits=${r.hits}`}`,
  );
}

if (liveHits.length === 0 && fixtureFails.length === 0) {
  console.log("ENIN_LANGUAGE_PURITY: PASS");
  process.exit(0);
}

console.log("ENIN_LANGUAGE_PURITY: FAIL");
process.exit(1);
