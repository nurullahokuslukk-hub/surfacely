import { expect, test } from "playwright/test";
import { enIn } from "../../src/v2/i18n/enIn";
import {
  assertCleanDiagnostics,
  assertHeaderControlsInViewport,
  assertNoHorizontalOverflow,
  attachPageDiagnostics,
  gotoV2,
} from "../helpers/v2";

const INDIA_VIEWPORTS = [
  { width: 320, height: 640 },
  { width: 360, height: 640 },
  { width: 390, height: 844 },
  { width: 412, height: 915 },
  { width: 430, height: 932 },
  { width: 1440, height: 900 },
] as const;

async function selectIndiaTryBasics(page: import("playwright/test").Page) {
  await expect(page.getByRole("radio", { name: enIn.india.try.prelaunch })).toBeVisible();
  await page.getByRole("radio", { name: enIn.india.try.prelaunch }).check();
  await page.getByRole("radio", { name: enIn.india.try.web }).check();
  await page.getByRole("checkbox", { name: enIn.india.try.surfaceLanding }).check();
  await page.getByTestId("v2-try-continue").click();
  await page.getByTestId("v2-try-run").click();
  await expect(page.getByTestId("v2-india-primary-finding")).toBeVisible({ timeout: 15000 });
}

test.describe("India validation mode", () => {
  test("baseline without market=in keeps TR/HI marketing", async ({ page }) => {
    await gotoV2(page, "/", { experience: "v2", locale: "hi" });
    await expect(page.getByRole("heading", { level: 1 })).not.toContainText("Build fast. Launch clear.");
    await expect(page.getByTestId("v2-india-price")).toHaveCount(0);
  });

  test("market=in shows India English hero and CTA", async ({ page }) => {
    const diagnostics = attachPageDiagnostics(page);
    await gotoV2(page, "/", {
      experience: "v2",
      market: "in",
      locale: "enIn",
      viewport: { width: 390, height: 844 },
    });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Build fast. Launch clear.");
    await expect(page.getByTestId("v2-site-cta-try")).toContainText("Audit my launch story");
    assertCleanDiagnostics(diagnostics);
  });

  test("priceCell A/B/C only in India mode with correct INR values", async ({ page }) => {
    for (const [cell, oneTime] of [
      ["a", "₹499"],
      ["b", "₹999"],
      ["c", "₹1,499"],
    ] as const) {
      await gotoV2(page, "/", {
        experience: "v2",
        market: "in",
        priceCell: cell,
        locale: "enIn",
      });
      await expect(page.getByTestId("v2-india-price")).toBeVisible();
      await expect(page.getByTestId("v2-india-price")).toContainText(oneTime);
    }
    await gotoV2(page, "/", { experience: "v2", priceCell: "a" });
    await expect(page.getByTestId("v2-india-price")).toHaveCount(0);
  });

  for (const viewport of INDIA_VIEWPORTS) {
    test(`India CTA visible at ${viewport.width}px`, async ({ page }) => {
      await gotoV2(page, "/", {
        experience: "v2",
        market: "in",
        locale: "enIn",
        viewport,
        reduceMotion: true,
      });
      await assertHeaderControlsInViewport(page);
      await assertNoHorizontalOverflow(page);
    });
  }

  test("India English try flow reaches primary finding with evidence", async ({ page }) => {
    const diagnostics = attachPageDiagnostics(page);
    await gotoV2(page, "/", {
      experience: "v2",
      market: "in",
      locale: "enIn",
      viewport: { width: 1280, height: 800 },
    });
    await page.getByTestId("v2-site-cta-try").click();
    await expect(page.getByRole("radio", { name: enIn.india.try.prelaunch })).toBeVisible();
    await selectIndiaTryBasics(page);
    await expect(page.getByText(enIn.india.result.sourceEvidence)).toBeVisible();
    assertCleanDiagnostics(diagnostics);
  });

  test("India Hindi try flow has no Turkish leakage in hero", async ({ page }) => {
    await gotoV2(page, "/", {
      experience: "v2",
      market: "in",
      locale: "hi",
      viewport: { width: 390, height: 844 },
    });
    await expect(page.getByRole("heading", { level: 1 })).not.toContainText("MVP");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("तेज़");
  });
});
