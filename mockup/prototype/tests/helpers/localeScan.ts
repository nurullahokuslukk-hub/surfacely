import { expect, type Page } from "playwright/test";
import {
  hasTurkishAsciiPhrase,
  hasTurkishDiacritic,
  TURKISH_DIACRITIC,
} from "../../tools/enin_language_rules.mjs";

/** Collect visible text nodes under body (skip script/style). */
export async function collectVisibleText(page: Page): Promise<string> {
  return page.evaluate(() => {
    const skip = new Set(["SCRIPT", "STYLE", "NOSCRIPT"]);
    const parts: string[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node: Node | null = walker.nextNode();
    while (node) {
      const parent = node.parentElement;
      if (parent && !skip.has(parent.tagName)) {
        const style = window.getComputedStyle(parent);
        if (style.display !== "none" && style.visibility !== "hidden") {
          const t = (node.textContent || "").trim();
          if (t) parts.push(t);
        }
      }
      node = walker.nextNode();
    }
    return parts.join("\n");
  });
}

export async function assertNoVisibleTurkish(page: Page, label: string): Promise<void> {
  const text = await collectVisibleText(page);
  const diacriticHits = text.match(new RegExp(TURKISH_DIACRITIC.source, "g")) ?? [];
  expect(
    diacriticHits,
    `${label}: Turkish diacritics in visible text: ${diacriticHits.slice(0, 10).join(" ")}`,
  ).toEqual([]);
  expect(
    hasTurkishDiacritic(text),
    `${label}: Turkish diacritic helper flagged visible text`,
  ).toBe(false);
  expect(
    hasTurkishAsciiPhrase(text),
    `${label}: Turkish ASCII phrase in visible text`,
  ).toBe(false);
}

export async function assertDocumentLang(page: Page, expected: string): Promise<void> {
  const lang = await page.evaluate(() => document.documentElement.lang);
  expect(lang).toBe(expected);
}
