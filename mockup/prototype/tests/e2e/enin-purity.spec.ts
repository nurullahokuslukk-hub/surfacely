import { expect, test } from "playwright/test";
import { enIn } from "../../src/v2/i18n/enIn";
import {
  assertCleanDiagnostics,
  assertNoHorizontalOverflow,
  attachPageDiagnostics,
  gotoV2,
} from "../helpers/v2";
import { assertDocumentLang, assertNoVisibleTurkish } from "../helpers/localeScan";

const VIEWPORTS = [
  { width: 320, height: 640 },
  { width: 360, height: 640 },
  { width: 390, height: 844 },
  { width: 412, height: 915 },
  { width: 430, height: 932 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
] as const;

async function clearLocaleStorage(page: import("playwright/test").Page) {
  await page.addInitScript(() => {
    try {
      localStorage.removeItem("surfacely.prototype.locale.v3");
      localStorage.removeItem("surfacely.prototype.locale.india.v1");
    } catch {
      // ignore
    }
  });
}

async function runIndiaTryToResults(page: import("playwright/test").Page) {
  await page.getByTestId("v2-site-cta-try").click();
  await page.getByRole("radio", { name: enIn.india.try.prelaunch }).check();
  await page.getByRole("radio", { name: enIn.india.try.web }).check();
  await page.getByRole("checkbox", { name: enIn.india.try.surfaceLanding }).check();
  await page.getByTestId("v2-try-continue").click();
  await page.getByTestId("v2-try-run").click();
  await expect(page.getByTestId("v2-india-primary-finding")).toBeVisible({ timeout: 15000 });
}

test.describe("TASK-024 en-IN document language", () => {
  test("India fresh context defaults to en-IN and persists Hindi", async ({ page }) => {
    await page.goto("/?experience=v2&market=in", { waitUntil: "domcontentloaded" });
    await page.evaluate(() => {
      localStorage.removeItem("surfacely.prototype.locale.v3");
      localStorage.removeItem("surfacely.prototype.locale.india.v1");
      localStorage.setItem("surfacely.prototype.reduceMotion", "true");
    });
    await page.goto("/?experience=v2&market=in", { waitUntil: "networkidle" });
    await assertDocumentLang(page, "en-IN");

    await page.getByRole("button", { name: enIn.aria.openSettings }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("dialog").getByRole("button", { name: enIn.meta.nameHi }).click();
    await expect
      .poll(async () => page.evaluate(() => document.documentElement.lang))
      .toBe("hi");
    await expect
      .poll(async () =>
        page.evaluate(() => localStorage.getItem("surfacely.prototype.locale.india.v1")),
      )
      .toBe("hi");

    await page.goto("/?experience=v2&market=in", { waitUntil: "networkidle" });
    await assertDocumentLang(page, "hi");
  });

  test("baseline TR/HI html lang still works without market=in", async ({ page }) => {
    await gotoV2(page, "/", { experience: "v2", locale: "tr" });
    await assertDocumentLang(page, "tr");
    await gotoV2(page, "/", { experience: "v2", locale: "hi" });
    await assertDocumentLang(page, "hi");
  });
});

test.describe("TASK-024 en-IN visible text purity", () => {
  for (const viewport of VIEWPORTS) {
    test(`SITE_HOME en-IN has no Turkish at ${viewport.width}px`, async ({ page }) => {
      const diagnostics = attachPageDiagnostics(page);
      await gotoV2(page, "/", {
        experience: "v2",
        market: "in",
        locale: "enIn",
        viewport,
        reduceMotion: true,
      });
      await assertDocumentLang(page, "en-IN");
      await assertNoVisibleTurkish(page, `SITE_HOME@${viewport.width}`);
      await assertNoHorizontalOverflow(page);
      assertCleanDiagnostics(diagnostics);
    });
  }

  test("priceCell A/B/C en-IN surfaces have no Turkish", async ({ page }) => {
    for (const cell of ["a", "b", "c"] as const) {
      await gotoV2(page, "/", {
        experience: "v2",
        market: "in",
        priceCell: cell,
        locale: "enIn",
        viewport: { width: 390, height: 844 },
      });
      await expect(page.getByTestId("v2-india-price")).toBeVisible();
      await assertNoVisibleTurkish(page, `priceCell=${cell}`);
    }
  });

  test("try → finding → workspace en-IN has no Turkish", async ({ page }) => {
    const diagnostics = attachPageDiagnostics(page);
    await gotoV2(page, "/", {
      experience: "v2",
      market: "in",
      locale: "enIn",
      viewport: { width: 1280, height: 800 },
      reduceMotion: true,
    });
    await assertNoVisibleTurkish(page, "SITE_HOME");
    await runIndiaTryToResults(page);
    await assertNoVisibleTurkish(page, "TRY_RESULTS");

    await page.getByRole("button", { name: enIn.try.results.openFinding }).first().click();
    await assertNoVisibleTurkish(page, "TRY_FINDING");

    await page.getByRole("button", { name: enIn.try.finding.back }).click();
    await page.getByRole("button", { name: enIn.try.results.saveContinue }).click();
    await expect(page.locator("#v2-ws-main")).toBeVisible();
    await assertNoVisibleTurkish(page, "WS_OVERVIEW");

    const navLabels = [
      enIn.ws.rail.audits,
      enIn.ws.rail.findings,
      enIn.ws.rail.evidence,
      enIn.ws.rail.history,
      enIn.ws.rail.data,
    ];
    for (const label of navLabels) {
      await page.getByRole("button", { name: label, exact: true }).first().click();
      await assertNoVisibleTurkish(page, `workspace:${label}`);
    }
    assertCleanDiagnostics(diagnostics);
  });
});
