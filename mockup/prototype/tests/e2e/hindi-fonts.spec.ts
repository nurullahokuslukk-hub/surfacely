import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test, type Page } from "playwright/test";
import { hi } from "../../src/v2/i18n/hi";
import { gotoV2 } from "../helpers/v2";

const SITE_WIDTHS = [320, 390, 1440] as const;
const DESKTOP_VIEWPORT = { width: 1440, height: 900 } as const;
const HINDI_FONT_SAMPLE = "निःशुल्क आज़माएँ";
const NOTO_SUBSTRING = "noto sans devanagari";

const shotDir = resolve(dirname(fileURLToPath(import.meta.url)), "../../test-results/hindi-font-shots");

type FontViolation = {
  tag: string;
  className: string;
  text: string;
  fontFamily: string;
};

async function waitForFontsReady(page: Page): Promise<void> {
  await page.evaluate(() => document.fonts.ready);
}

async function assertNotoFontChecks(page: Page): Promise<void> {
  const checks = await page.evaluate((sample) => {
    const family = '"Noto Sans Devanagari"';
    return {
      w400: document.fonts.check(`400 16px ${family}`, sample),
      w700: document.fonts.check(`700 16px ${family}`, sample),
    };
  }, HINDI_FONT_SAMPLE);

  expect(checks.w400, "Noto Sans Devanagari 400 loaded").toBe(true);
  expect(checks.w700, "Noto Sans Devanagari 700 loaded").toBe(true);
}

async function collectDevanagariFontViolations(page: Page): Promise<FontViolation[]> {
  return page.evaluate((notoNeedle) => {
    const DEVANAGARI = /\p{Script=Devanagari}/u;
    const PUNCT_ONLY = /^[\s\p{P}\p{S}]+$/u;
    const LATIN_ONLY = /^[\s\p{Script=Latin}\p{N}\p{P}\p{S}]+$/u;

    function getDirectText(el: Element): string {
      let text = "";
      for (const node of el.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) {
          text += node.textContent ?? "";
        }
      }
      return text.trim();
    }

    function isVisible(el: Element): boolean {
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") return false;
      if (Number.parseFloat(style.opacity) === 0) return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    }

    const violations: FontViolation[] = [];
    const elements = document.querySelectorAll<HTMLElement>("body *");

    for (const el of elements) {
      if (!isVisible(el)) continue;

      const directText = getDirectText(el);
      if (!directText || PUNCT_ONLY.test(directText) || LATIN_ONLY.test(directText)) continue;
      if (!DEVANAGARI.test(directText)) continue;

      if (el.getAttribute("lang") === "en" && !DEVANAGARI.test(directText)) continue;

      const fontFamily = window.getComputedStyle(el).fontFamily;
      if (!fontFamily.toLowerCase().includes(notoNeedle)) {
        violations.push({
          tag: el.tagName.toLowerCase(),
          className: typeof el.className === "string" ? el.className : "",
          text: directText.slice(0, 80),
          fontFamily,
        });
      }
    }

    return violations;
  }, NOTO_SUBSTRING);
}

async function assertAllDevanagariUsesNoto(page: Page): Promise<void> {
  const violations = await collectDevanagariFontViolations(page);
  expect(
    violations,
    violations.map((v) => `${v.tag}.${v.className} "${v.text}" → ${v.fontFamily}`).join("\n"),
  ).toEqual([]);
}

async function assertSelectorUsesNoto(page: Page, selector: string): Promise<void> {
  const fontFamily = await page.locator(selector).first().evaluate((el) => {
    return window.getComputedStyle(el).fontFamily;
  });
  expect(fontFamily.toLowerCase(), selector).toContain(NOTO_SUBSTRING);
}

async function startTryFlow(page: Page): Promise<void> {
  await page.getByTestId("v2-site-cta-try").click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(hi.try.input.title);
  await page.getByRole("button", { name: hi.try.input.continue }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(hi.try.scope.title);
}

async function runAnalysisToResults(page: Page): Promise<void> {
  await page.getByRole("button", { name: hi.try.scope.run }).click();
  await expect(page.getByRole("heading", { level: 1, name: hi.try.results.title })).toBeVisible({
    timeout: 15000,
  });
}

async function openWorkspaceOverview(page: Page): Promise<void> {
  await page.getByTestId("v2-mkt-header").getByRole("button", { name: hi.site.ctaLogin }).click();
  await expect(page.locator("#v2-ws-main")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1, name: hi.ws.overview.commandTitle })).toBeVisible();
}

test.describe("Hindi fonts", () => {
  test.beforeAll(() => {
    mkdirSync(shotDir, { recursive: true });
  });

  for (const width of SITE_WIDTHS) {
    test(`SITE_HOME HI fonts @${width}`, async ({ page }) => {
      await gotoV2(page, "/", {
        locale: "hi",
        reduceMotion: true,
        viewport: { width, height: 900 },
      });
      await expect(page.getByTestId("v2-mkt-header")).toBeVisible();
      await waitForFontsReady(page);

      await assertNotoFontChecks(page);
      await assertAllDevanagariUsesNoto(page);

      if (width === 1440) {
        await assertSelectorUsesNoto(page, "h1.v2-mkt-hero__headline");
        await assertSelectorUsesNoto(page, "span.v2-mkt-hero__accent");
        await assertSelectorUsesNoto(page, "h2.v2-mkt-product__title");
        await assertSelectorUsesNoto(page, "h2.v2-mkt-integration__title");
      }

      await page.screenshot({
        path: resolve(shotDir, `site-home-hi-${width}.png`),
        fullPage: true,
      });
    });
  }

  test("TRY_RESULTS HI fonts @1440", async ({ page }) => {
    await gotoV2(page, "/", {
      locale: "hi",
      reduceMotion: true,
      viewport: DESKTOP_VIEWPORT,
    });
    await startTryFlow(page);
    await runAnalysisToResults(page);
    await waitForFontsReady(page);

    await assertNotoFontChecks(page);
    await assertAllDevanagariUsesNoto(page);

    await page.screenshot({
      path: resolve(shotDir, "try-results-hi-1440.png"),
      fullPage: true,
    });
  });

  test("workspace overview HI fonts @1440", async ({ page }) => {
    await gotoV2(page, "/", {
      locale: "hi",
      reduceMotion: true,
      viewport: DESKTOP_VIEWPORT,
    });
    await openWorkspaceOverview(page);
    await waitForFontsReady(page);

    await assertNotoFontChecks(page);
    await assertAllDevanagariUsesNoto(page);

    await page.screenshot({
      path: resolve(shotDir, "workspace-overview-hi-1440.png"),
      fullPage: true,
    });
  });

  test("SITE_HOME TR does not break @390", async ({ page }) => {
    await gotoV2(page, "/", {
      locale: "tr",
      reduceMotion: true,
      viewport: { width: 390, height: 844 },
    });
    await expect(page.getByTestId("v2-mkt-header")).toBeVisible();
    await waitForFontsReady(page);

    await page.screenshot({
      path: resolve(shotDir, "site-home-tr-390.png"),
      fullPage: true,
    });
  });
});
