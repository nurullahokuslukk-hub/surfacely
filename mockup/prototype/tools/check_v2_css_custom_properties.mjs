#!/usr/bin/env node
/**
 * Fail if any var(--custom-prop) under src/v2/styles/ has no matching --custom-prop: definition
 * in the same scanned tree (tokens.css or sibling stylesheets).
 *
 * Parsing (documented simplifications):
 * - Block comments /* ... *\/ and line comments // ... are stripped before matching.
 * - var() names: /var\(\s*--([a-zA-Z0-9_-]+)/g (handles var(--x) and var(--x, fallback); nested var() re-scanned).
 * - Definitions: /--([a-zA-Z0-9_-]+)\s*:/g on stripped content; line numbers from original file.
 *
 * Run from mockup/prototype: node tools/check_v2_css_custom_properties.mjs
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const STYLES_ROOT = resolve("src/v2/styles");

const VAR_USE_RE = /var\(\s*--([a-zA-Z0-9_-]+)/g;
const VAR_DEF_RE = /--([a-zA-Z0-9_-]+)\s*:/g;

function stripComments(css) {
  let out = "";
  let i = 0;
  while (i < css.length) {
    if (css[i] === "/" && css[i + 1] === "*") {
      i += 2;
      while (i < css.length && !(css[i] === "*" && css[i + 1] === "/")) i++;
      i += 2;
      continue;
    }
    if (css[i] === "/" && css[i + 1] === "/") {
      while (i < css.length && css[i] !== "\n") i++;
      continue;
    }
    out += css[i];
    i++;
  }
  return out;
}

function walkCss(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walkCss(p, out);
    else if (name.endsWith(".css")) out.push(p);
  }
  return out;
}

function lineOf(text, index) {
  let line = 1;
  for (let i = 0; i < index && i < text.length; i++) {
    if (text[i] === "\n") line++;
  }
  return line;
}

function collectUses(text) {
  const stripped = stripComments(text);
  const uses = [];
  let m;
  VAR_USE_RE.lastIndex = 0;
  while ((m = VAR_USE_RE.exec(stripped))) {
    const name = m[1];
    const index = m.index;
    uses.push({ name, line: lineOf(text, index) });
  }
  return uses;
}

function collectDefs(text) {
  const stripped = stripComments(text);
  const defs = new Set();
  let m;
  VAR_DEF_RE.lastIndex = 0;
  while ((m = VAR_DEF_RE.exec(stripped))) {
    defs.add(m[1]);
  }
  return defs;
}

const files = walkCss(STYLES_ROOT);
const allDefs = new Set();
for (const file of files) {
  const text = readFileSync(file, "utf8");
  for (const d of collectDefs(text)) allDefs.add(d);
}

const undefined = [];
let mktNavyUsed = false;
let mktNavyDefined = allDefs.has("v2-mkt-navy");

for (const file of files) {
  const text = readFileSync(file, "utf8");
  const rel = relative(resolve("."), file);
  for (const { name, line } of collectUses(text)) {
    if (name === "v2-mkt-navy") mktNavyUsed = true;
    if (!allDefs.has(name)) {
      undefined.push({ file: rel, line, name });
    }
  }
}

if (mktNavyUsed && !mktNavyDefined) {
  undefined.push({
    file: "(regression)",
    line: 0,
    name: "v2-mkt-navy",
  });
}

if (undefined.length) {
  console.error(`CSS CUSTOM PROPERTIES: FAIL (${undefined.length})`);
  for (const u of undefined) {
    console.error(`  ${u.file}:${u.line}  var(--${u.name}) is undefined in ${relative(resolve("."), STYLES_ROOT)}/**`);
  }
  process.exit(1);
}

console.log("CSS CUSTOM PROPERTIES: PASS");
process.exit(0);
