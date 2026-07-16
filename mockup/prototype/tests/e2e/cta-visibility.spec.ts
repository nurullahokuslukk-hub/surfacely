import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test, type Locator, type Page } from "playwright/test";
import { gotoV2 } from "../helpers/v2";
import { contrastRatio, isTransparentBackground, parseColor } from "../helpers/contrast";

const LOCALES = ["tr", "hi"] as const;
const WIDTHS = [320, 360, 390, 1440] as const;
const MIN_CONTRAST = 4.5;
const MIN_TAP = 44;

const shotDir = resolve(dirname(fileURLToPath(import.meta.url)), "../../test-results/cta-shots");

async function assertPrimaryCta(
  locator: Locator,
  page: Page,
  label: string,
): Promise<void> {
  await expect(locator, label).toBeVisible();

  const text = await locator.textContent();
  expect(text?.trim(), `${label} text`).not.toBe("");

  const viewport = page.viewportSize();
  expect(viewport, "viewport size").not.toBeNull();

  const metrics = await locator.evaluate((el) => {
    const style = window.getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    return {
      display: style.display,
      visibility: style.visibility,
      opacity: style.opacity,
      backgroundColor: style.backgroundColor,
      color: style.color,
      width: rect.width,
      height: rect.height,
      x: rect.x,
      y: rect.y,
    };
  });

  expect(metrics.display, `${label} display`).not.toBe("none");
  expect(metrics.visibility, `${label} visibility`).not.toBe("hidden");
  expect(Number.parseFloat(metrics.opacity), `${label} opacity`).toBeGreaterThan(0);
  expect(isTransparentBackground(metrics.backgroundColor), `${label} background`).toBe(false);

  const bg = parseColor(metrics.backgroundColor);
  const fg = parseColor(metrics.color);
  expect(bg, `${label} parsed background`).not.toBeNull();
  expect(fg, `${label} parsed foreground`).not.toBeNull();
  expect(contrastRatio(fg!, bg!), `${label} contrast`).toBeGreaterThanOrEqual(MIN_CONTRAST);

  expect(metrics.width, `${label} width`).toBeGreaterThanOrEqual(MIN_TAP);
  expect(metrics.height, `${label} height`).toBeGreaterThanOrEqual(MIN_TAP);

  expect(metrics.x, `${label} left`).toBeGreaterThanOrEqual(0);
  expect(metrics.y, `${label} top`).toBeGreaterThanOrEqual(0);
  expect(metrics.x + metrics.width, `${label} right`).toBeLessThanOrEqual(viewport!.width + 0.5);
  expect(metrics.y + metrics.height, `${label} bottom`).toBeLessThanOrEqual(viewport!.height + 0.5);
}

test.describe("Primary CTA visibility and contrast", () => {
  test.beforeAll(() => {
    mkdirSync(shotDir, { recursive: true });
  });

  for (const locale of LOCALES) {
    for (const width of WIDTHS) {
      test(`header and hero CTAs at ${locale} / ${width}px`, async ({ page }) => {
        await gotoV2(page, "/", {
          locale,
          reduceMotion: true,
          viewport: { width, height: 900 },
        });
        await expect(page.getByTestId("v2-mkt-header")).toBeVisible();

        await assertPrimaryCta(page.getByTestId("v2-site-cta-try"), page, "header try CTA");

        const heroButtons = page.locator(".v2-mkt-hero__cta button.v2-mkt-btn-navy");
        const count = await heroButtons.count();
        for (let i = 0; i < count; i++) {
          const btn = heroButtons.nth(i);
          if (!(await btn.isVisible())) continue;
          await assertPrimaryCta(btn, page, `hero navy button ${i}`);
        }

        await page.locator('[data-testid="v2-mkt-header"]').screenshot({
          path: resolve(shotDir, `cta-${locale}-${width}.png`),
        });
      });
    }
  }
});
