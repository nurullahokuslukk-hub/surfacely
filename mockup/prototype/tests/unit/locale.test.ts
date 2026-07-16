import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { hi } from "../../src/v2/i18n/hi";
import { tr } from "../../src/v2/i18n/tr";

const DEVANAGARI = /[\u0900-\u097F]/;

const AI_RESULT_KEYS = [
  "resultLabel",
  "resultSummarizeEvidence",
  "resultSimplifyFinding",
  "resultCompareEvidence",
  "resultShowBasis",
  "resultNextCheck",
] as const;

describe("V2 AI result locale keys", () => {
  it("defines all AI result keys in TR and HI dictionaries", () => {
    for (const key of AI_RESULT_KEYS) {
      expect(typeof tr.ai[key]).toBe("string");
      expect(tr.ai[key].trim().length).toBeGreaterThan(0);
      expect(typeof hi.ai[key]).toBe("string");
      expect(hi.ai[key].trim().length).toBeGreaterThan(0);
    }
  });

  it("uses Devanagari script in Hindi AI result strings", () => {
    for (const key of AI_RESULT_KEYS) {
      expect(hi.ai[key], `hi.ai.${key}`).toMatch(DEVANAGARI);
    }
  });

  it("keeps TR and HI AI result copy distinct (no Turkish leakage in HI)", () => {
    for (const key of AI_RESULT_KEYS) {
      expect(hi.ai[key]).not.toBe(tr.ai[key]);
    }
  });
});

describe("locale parity scripts", () => {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

  it("check_v2_locale_parity.mjs exits 0", () => {
    expect(() =>
      execFileSync("node", ["tools/check_v2_locale_parity.mjs"], {
        cwd: root,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      }),
    ).not.toThrow();
  });

  it("check_v2_color_literals.mjs exits 0", () => {
    expect(() =>
      execFileSync("node", ["tools/check_v2_color_literals.mjs"], {
        cwd: root,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      }),
    ).not.toThrow();
  });
});
