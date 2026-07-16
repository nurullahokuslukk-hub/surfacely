#!/usr/bin/env node
/**
 * Fail if hex/rgb/rgba color literals appear outside tokens.css.
 * Allowed exception: data: URLs in CSS (encoded SVG strokes) — documented inline.
 * Run from mockup/prototype: node tools/check_v2_color_literals.mjs
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const ROOT = resolve("src/v2");
const ALLOWED = new Set([resolve("src/v2/styles/tokens.css")]);

/** Narrow exceptions: encoded SVG data-URLs may contain stroke='%23...' */
const DATA_URL_EXCEPTION = /url\(\s*["']?data:/i;

const COLOR_RE =
  /(?:^|[^a-zA-Z0-9_-])(#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b|rgba?\([^)]*\))/g;

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (/\.(css|tsx|ts)$/.test(name) && !name.endsWith(".d.ts")) out.push(p);
  }
  return out;
}

const files = walk(ROOT).filter((f) => !ALLOWED.has(f));
const violations = [];

for (const file of files) {
  const text = readFileSync(file, "utf8");
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    if (DATA_URL_EXCEPTION.test(line)) return; // documented: SVG data-URL stroke colors
    COLOR_RE.lastIndex = 0;
    let m;
    while ((m = COLOR_RE.exec(line))) {
      violations.push({
        file: relative(resolve("."), file),
        line: i + 1,
        match: m[1],
        snippet: line.trim().slice(0, 120),
      });
    }
  });
}

if (violations.length) {
  console.error(`COLOR LITERALS: FAIL (${violations.length})`);
  for (const v of violations) {
    console.error(`  ${v.file}:${v.line}  ${v.match}  | ${v.snippet}`);
  }
  process.exit(1);
}

console.log("COLOR LITERALS: PASS (0 outside tokens.css)");
process.exit(0);
