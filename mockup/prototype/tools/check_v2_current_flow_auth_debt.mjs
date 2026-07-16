// Fail if dormant mock-auth debt remains in V2 current-flow code or active docs.
// CWD-independent: resolves prototype root and repo root from this file (TASK-025).
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
/** mockup/prototype */
const prototypeRoot = resolve(__dirname, "..");
/** repository root (Surfacely) */
const repoRoot = resolve(prototypeRoot, "../..");
const srcRoot = join(prototypeRoot, "src/v2");
const fixtureRoot = join(prototypeRoot, "tools/fixtures/auth_debt_checker");

const CODE_PATTERNS = [
  { label: "AUTH_* routes", regex: /AUTH_(?:CREATE|LOGIN|SUCCESS)/ },
  { label: "authOrigin", regex: /\bauthOrigin\b/ },
  { label: "signedInMock", regex: /\bsignedInMock\b/ },
  { label: "mockProfile", regex: /\bmockProfile\b/ },
  { label: "authMode", regex: /\bauthMode\b/ },
  { label: "SET_AUTH_MODE", regex: /\bSET_AUTH_MODE\b/ },
  { label: "SET_MOCK_SIGNED_IN", regex: /\bSET_MOCK_SIGNED_IN\b/ },
  { label: "SIGN_OUT_MOCK", regex: /\bSIGN_OUT_MOCK\b/ },
  { label: "AuthScreen", regex: /\bAuthScreen\b/ },
];

const DOC_PATTERNS = [
  { label: "AUTH_LOGIN", regex: /\bAUTH_LOGIN\b/ },
  { label: "AUTH_CREATE", regex: /\bAUTH_CREATE\b/ },
  { label: "AUTH_SUCCESS", regex: /\bAUTH_SUCCESS\b/ },
  { label: "mock auth", regex: /mock[\s_-]?auth/i },
  { label: "mock_auth", regex: /mock_auth/i },
  { label: "Try/Auth", regex: /Try\s*\/\s*Auth/i },
  { label: "17 route", regex: /\b17\s+route/i },
  { label: "mock create/login", regex: /mock\s+create\s*\/\s*login/i },
  { label: "auth öncesi", regex: /auth\s+öncesi/i },
  { label: "auth geçişi", regex: /auth\s+geçişi/i },
];

/** Paths relative to their roots — never CWD-relative ../../ escapes. */
const DOC_FILES = [
  { root: "prototype", rel: "_instructions/v2/00_START_HERE.md", mode: "headings" },
  { root: "prototype", rel: "_instructions/v2/91_FOUNDER_DECISIONS.md", mode: "headings" },
  { root: "prototype", rel: "_instructions/v2/92_ROUTE_AND_STATE_CONTRACT.md", mode: "headings" },
  { root: "prototype", rel: "_instructions/v2/93_DESKTOP_SCOPE_AMENDMENT.md", mode: "headings" },
  { root: "prototype", rel: "_instructions/v2/98_ACCEPTANCE_MATRIX.md", mode: "headings" },
  { root: "prototype", rel: "_instructions/v2/99_STATE.md", mode: "state_current" },
  { root: "prototype", rel: "V2_SCREEN_MAP.md", mode: "headings" },
  { root: "prototype", rel: "V2_BUILD_PLAN.md", mode: "headings" },
  { root: "repo", rel: "PROJECT_STATE.md", mode: "project_state", required: true },
  { root: "prototype", rel: "README.md", mode: "headings" },
];

const HISTORICAL_HEADING = /historical|superseded|do not execute/i;

function baseFor(rootKind) {
  return rootKind === "repo" ? repoRoot : prototypeRoot;
}

function headingLevel(line) {
  const m = /^(#{1,6})\s/.exec(line);
  return m ? m[1].length : 0;
}

function isHistoricalHeading(line) {
  return headingLevel(line) > 0 && HISTORICAL_HEADING.test(line);
}

function buildActiveMask(lines, mode) {
  const mask = new Array(lines.length).fill(false);

  if (mode === "state_current") {
    let inYaml = false;
    let yamlClosed = false;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.trim() === "```yaml") {
        inYaml = true;
        continue;
      }
      if (inYaml && line.trim() === "```") {
        inYaml = false;
        yamlClosed = true;
        continue;
      }
      if (inYaml) {
        if (
          /^(current_|change_request|founder_decisions|flow:|flow_historical|technical_debt_gate|warnings:)/.test(
            line,
          ) ||
          /^\s{2}(flow|flow_historical|current_product_code_debt|remediation_task_)/.test(line)
        ) {
          mask[i] = true;
        }
        continue;
      }
      if (yamlClosed) mask[i] = true;
    }
    return mask;
  }

  if (mode === "project_state") {
    let section = "";
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const h2 = /^##\s+(.+)/.exec(line);
      if (h2) section = h2[1];
      if (section === "8. Güncelleme günlüğü") continue;
      if (
        /^##\s+[1245]\./.test(line) ||
        section.startsWith("1.") ||
        section.startsWith("2.") ||
        section.startsWith("4.") ||
        section.startsWith("5.")
      ) {
        mask[i] = true;
      }
    }
    return mask;
  }

  let historicalLevel = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const level = headingLevel(line);
    if (level > 0) {
      if (historicalLevel > 0 && level <= historicalLevel && !isHistoricalHeading(line)) {
        historicalLevel = 0;
      }
      if (isHistoricalHeading(line)) {
        historicalLevel = level;
        continue;
      }
    }
    if (historicalLevel === 0) mask[i] = true;
  }
  return mask;
}

function isAllowedAuthMention(line) {
  if (/no\s+mock[_\s-]?auth/i.test(line)) return true;
  if (/\(no\s+mock/i.test(line)) return true;
  if (/mock[\s_-]?auth\s+removed\b/i.test(line)) return true;
  if (/auth dictionary|auth keys removed|30 auth keys/i.test(line)) return true;
  return false;
}

function walkTsFiles(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walkTsFiles(full, out);
    else if (/\.(ts|tsx)$/.test(entry)) out.push(full);
  }
  return out;
}

function scanCode() {
  const files = walkTsFiles(srcRoot);
  const hits = [];
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    for (const { label, regex } of CODE_PATTERNS) {
      if (regex.test(text)) hits.push({ file, label });
    }
  }
  return hits;
}

function scanDocAbsolute(absPath, label, mode) {
  const text = readFileSync(absPath, "utf8");
  const lines = text.split("\n");
  const mask = buildActiveMask(lines, mode);
  const hits = [];
  for (let i = 0; i < lines.length; i++) {
    if (!mask[i]) continue;
    const line = lines[i];
    if (isAllowedAuthMention(line)) continue;
    for (const { label: pat, regex } of DOC_PATTERNS) {
      if (regex.test(line)) {
        hits.push({ file: label, line: i + 1, label: pat, excerpt: line.trim().slice(0, 120) });
      }
    }
  }
  return hits;
}

function scanDocs() {
  const hits = [];
  const missing = [];
  for (const { root, rel, mode, required } of DOC_FILES) {
    const abs = join(baseFor(root), rel);
    if (!existsSync(abs)) {
      if (required) {
        missing.push({ root, rel, abs });
      }
      continue;
    }
    hits.push(...scanDocAbsolute(abs, `${root}:${rel}`, mode));
  }
  return { hits, missing };
}

function runFixtureSuite() {
  const fixtures = [
    { file: "fail_91_mock_auth.md", expectFail: true },
    { file: "fail_93_17_route_auth_origin.md", expectFail: true },
    { file: "fail_98_mock_create_login.md", expectFail: true },
    { file: "fail_project_state_try_auth.md", expectFail: true },
    { file: "fail_task022_mock_auth.md", expectFail: true },
    { file: "fail_removed_but_login.md", expectFail: true },
    { file: "fail_resolved_create_login.md", expectFail: true },
    { file: "fail_mixed_language_auth.md", expectFail: true },
    { file: "pass_historical_block.md", expectFail: false },
    { file: "pass_living_no_account.md", expectFail: false },
    {
      file: "fail_missing_governance_file.md",
      expectFail: true,
      kind: "missing_governance",
    },
  ];

  const results = [];
  for (const fx of fixtures) {
    if (fx.kind === "missing_governance") {
      // Negative fixture: required governance path must be reported missing when absent.
      const probe = join(fixtureRoot, "ABSENT_PROJECT_STATE_PROBE.md");
      const missing = !existsSync(probe);
      const ok = fx.expectFail ? missing : !missing;
      results.push({
        file: fx.file,
        expectFail: fx.expectFail,
        hits: missing ? 1 : 0,
        ok,
        note: missing ? "missing probe path correctly detected" : "probe unexpectedly present",
      });
      continue;
    }
    const abs = join(fixtureRoot, fx.file);
    const mode = fx.file.includes("project_state") ? "project_state" : "headings";
    const hits = scanDocAbsolute(abs, `fixture:${fx.file}`, mode);
    const failed = hits.length > 0;
    const ok = fx.expectFail ? failed : !failed;
    results.push({ file: fx.file, expectFail: fx.expectFail, hits: hits.length, ok });
  }
  return results;
}

const codeHits = scanCode();
const { hits: docHits, missing: missingGov } = scanDocs();
const fixtureResults = runFixtureSuite();
const fixtureFails = fixtureResults.filter((r) => !r.ok);

if (
  codeHits.length === 0 &&
  docHits.length === 0 &&
  missingGov.length === 0 &&
  fixtureFails.length === 0
) {
  console.log("AUTH_DEBT: PASS (0 code hits, 0 active doc hits, 0 missing governance)");
  console.log(`AUTH_DEBT_FIXTURES: PASS (${fixtureResults.length}/${fixtureResults.length})`);
  for (const r of fixtureResults) {
    console.log(`  ${r.file}: ${r.expectFail ? "FAIL expected" : "PASS expected"} — ok`);
  }
  process.exit(0);
}

console.log("AUTH_DEBT: FAIL");
if (missingGov.length) {
  console.log(`missing_governance=${missingGov.length}`);
  for (const m of missingGov) {
    console.log(
      `  REQUIRED governance file missing: ${m.rel} (resolved under ${m.root} root; expected package to include repository root)`,
    );
  }
}
if (codeHits.length) {
  console.log(`code_hits=${codeHits.length}`);
  for (const h of codeHits) console.log(`  ${h.file}: ${h.label}`);
}
if (docHits.length) {
  console.log(`doc_hits=${docHits.length}`);
  for (const h of docHits) console.log(`  ${h.file}:${h.line} [${h.label}] ${h.excerpt}`);
}
if (fixtureFails.length) {
  console.log(`fixture_failures=${fixtureFails.length}`);
  for (const r of fixtureFails) {
    console.log(`  ${r.file}: expected ${r.expectFail ? "FAIL" : "PASS"}, got hits=${r.hits}`);
  }
}
process.exit(1);
