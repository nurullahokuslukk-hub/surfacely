import { expect, test } from "playwright/test";
import { ALT_STATE_ORDER } from "../../src/app/flow";
import { hi as v1hi } from "../../src/i18n/hi";
import { hi } from "../../src/v2/i18n/hi";
import { tr as v2tr } from "../../src/v2/i18n/tr";
import {
  assertCleanDiagnostics,
  assertHeaderControlsInViewport,
  assertNoHorizontalOverflow,
  attachPageDiagnostics,
  gotoV2,
} from "../helpers/v2";

const VIEWPORTS = [
  { width: 320, height: 640 },
  { width: 360, height: 640 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
] as const;

async function startTryFlow(page: import("playwright/test").Page) {
  await page.getByTestId("v2-site-cta-try").click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(hi.try.input.title);
  await page.getByRole("button", { name: hi.try.input.continue }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(hi.try.scope.title);
}

async function runAnalysisToResults(page: import("playwright/test").Page) {
  await page.getByRole("button", { name: hi.try.scope.run }).click();
  await expect(page.getByRole("heading", { level: 1, name: hi.try.results.title })).toBeVisible({
    timeout: 15000,
  });
}

async function openWorkspaceFromSite(page: import("playwright/test").Page) {
  await page.getByTestId("v2-mkt-header").getByRole("button", { name: hi.site.ctaLogin }).click();
  await expect(page.locator("#v2-ws-main")).toBeVisible();
}

test.describe("V2 experience matrix", () => {
  test("default URL renders V2 SITE_HOME", async ({ page }) => {
    const diagnostics = attachPageDiagnostics(page);
    await gotoV2(page);
    await expect(page.getByTestId("v2-mkt-header")).toBeVisible();
    await expect(page.locator(".header")).toHaveCount(0);
    assertCleanDiagnostics(diagnostics);
  });

  test("unknown experience falls back to V2", async ({ page }) => {
    await gotoV2(page, "/", { experience: "bogus" });
    await expect(page.getByTestId("v2-mkt-header")).toBeVisible();
  });

  test("?experience=v1 renders V1 landing", async ({ page }) => {
    await gotoV2(page, "/", { experience: "v1" });
    await expect(page.locator(".header")).toBeVisible();
    await expect(page.getByTestId("v2-mkt-header")).toHaveCount(0);
    await expect(page.getByRole("button", { name: v1hi.m01.primaryCta })).toBeVisible();
  });
});

test.describe("SITE_HOME responsive header", () => {
  for (const viewport of VIEWPORTS) {
    test(`header controls in viewport at ${viewport.width}px`, async ({ page }) => {
      await gotoV2(page, "/", { viewport, reduceMotion: true });
      await assertHeaderControlsInViewport(page);
      await assertNoHorizontalOverflow(page);
    });
  }
});

test.describe("Try flow", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("input → scope → analysis → results → finding → decision → workspace", async ({ page }) => {
    const diagnostics = attachPageDiagnostics(page);
    await gotoV2(page, "/", { reduceMotion: true });

    await startTryFlow(page);
    await runAnalysisToResults(page);

    const saveBtn = page.getByRole("button", { name: hi.try.results.saveContinue });
    await expect(saveBtn).toBeDisabled();

    await page.getByRole("button", { name: hi.try.results.openFinding }).first().click();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.getByRole("button", { name: hi.try.finding.accept, exact: true }).click();

    await page.getByRole("button", { name: hi.try.finding.back }).click();
    await expect(saveBtn).toBeEnabled();
    await saveBtn.click();

    await expect(page.locator("#v2-ws-main")).toBeVisible();
    assertCleanDiagnostics(diagnostics);
  });

  test("save button stays disabled until a finding is opened", async ({ page }) => {
    await gotoV2(page, "/", { reduceMotion: true });
    await startTryFlow(page);
    await runAnalysisToResults(page);

    const saveBtn = page.getByRole("button", { name: hi.try.results.saveContinue });
    await expect(saveBtn).toBeDisabled();
    await expect(page.getByText(hi.try.results.saveContinueDisabledHint)).toBeVisible();
  });
});

test.describe("ALT states catalog", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("renders all 7 ALT tabs", async ({ page }) => {
    await gotoV2(page, "/", { reduceMotion: true });
    await startTryFlow(page);
    await runAnalysisToResults(page);
    await page.getByRole("button", { name: hi.try.results.openAlt }).click();

    await expect(page.getByRole("heading", { level: 1, name: hi.alt.catalogTitle })).toBeVisible();

    for (const id of ALT_STATE_ORDER) {
      const tab = page.getByRole("tab", { name: hi.alt[id].title });
      await tab.click();
      await expect(tab).toHaveAttribute("aria-selected", "true");
      await expect(page.getByRole("tabpanel")).toContainText(hi.alt[id].body);
    }
  });
});

test.describe("Workspace routes", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("navigates six primary workspace routes", async ({ page }) => {
    await gotoV2(page, "/", { reduceMotion: true });
    await openWorkspaceFromSite(page);

    const routes = [
      { label: hi.ws.rail.overview, heading: hi.ws.overview.commandTitle },
      { label: hi.ws.rail.findings, heading: hi.ws.findings.title },
      { label: hi.ws.rail.evidence, heading: hi.ws.evidence.title },
      { label: hi.ws.rail.audits, heading: hi.ws.audits.title },
      { label: hi.ws.rail.history, heading: hi.ws.history.title },
      { label: hi.ws.rail.data, heading: hi.ws.data.title },
    ] as const;

    for (const route of routes) {
      await page.getByRole("button", { name: route.label, exact: true }).first().click();
      await expect(page.getByRole("heading", { level: 1, name: route.heading })).toBeVisible();
    }
  });

  test("list/board toggle and inspector AI result", async ({ page }) => {
    await gotoV2(page, "/", { reduceMotion: true });
    await openWorkspaceFromSite(page);

    await page.getByRole("button", { name: hi.ws.rail.findings, exact: true }).first().click();
    await page.getByRole("button", { name: hi.ws.findings.board }).click();
    await expect(page.locator(".v2-board")).toBeVisible();

    await page.getByRole("button", { name: hi.ws.findings.list }).click();
    await page.getByRole("button", { name: hi.try.results.openFinding }).first().click();

    await expect(page.locator(".v2-inspector-shell")).toBeVisible();
    await page.getByRole("button", { name: hi.ai.summarizeEvidence }).click();
    await expect(page.getByTestId("v2-ai-result")).toBeVisible({ timeout: 5000 });
    await expect(page.getByTestId("v2-ai-result")).toContainText(hi.ai.resultSummarizeEvidence);
  });
});

test.describe("Settings locale switch", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("TR ↔ HI preserves route on SITE_HOME", async ({ page }) => {
    await gotoV2(page, "/", { locale: "hi", reduceMotion: true });
    await page.getByRole("button", { name: hi.aria.openSettings }).click();
    await page.getByRole("button", { name: hi.meta.nameTr }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "tr");

    await page.getByRole("button", { name: v2tr.settings.close }).click();
    await expect(page.getByTestId("v2-mkt-header")).toBeVisible();

    await page.getByRole("button", { name: v2tr.aria.openSettings }).click();
    await page.getByRole("button", { name: v2tr.meta.nameHi }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "hi");
  });
});

test.describe("Desktop gate", () => {
  test("shows gate below 1024px on non-SITE_HOME routes", async ({ page }) => {
    await gotoV2(page, "/", { viewport: { width: 390, height: 844 }, reduceMotion: true });
    await page.getByTestId("v2-site-cta-try").click();
    await expect(page.getByRole("heading", { level: 1, name: hi.desktopGate.title })).toBeVisible();
    await expect(page.locator("span[lang='en']")).toContainText("TRY_INPUT");
  });

  test("SITE_HOME remains available at 768px", async ({ page }) => {
    await gotoV2(page, "/", { viewport: { width: 768, height: 1024 }, reduceMotion: true });
    await expect(page.getByTestId("v2-mkt-header")).toBeVisible();
  });
});

test.describe("Resize state preservation", () => {
  test("keeps workspace route after viewport resize", async ({ page }) => {
    await gotoV2(page, "/", { viewport: { width: 1280, height: 800 }, reduceMotion: true });
    await openWorkspaceFromSite(page);
    await page.getByRole("button", { name: hi.ws.rail.findings, exact: true }).first().click();
    await expect(page.getByRole("heading", { level: 1, name: hi.ws.findings.title })).toBeVisible();

    await page.setViewportSize({ width: 1920, height: 1080 });
    await expect(page.getByRole("heading", { level: 1, name: hi.ws.findings.title })).toBeVisible();
    await expect(page.locator("[data-route='WS_FINDINGS']")).toBeVisible();
  });
});

test.describe("Runtime hygiene", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("no console errors, page errors, or external requests during SITE_HOME visit", async ({ page }) => {
    const diagnostics = attachPageDiagnostics(page);
    await gotoV2(page);
    await expect(page.getByTestId("v2-mkt-header")).toBeVisible();
    assertCleanDiagnostics(diagnostics);
  });
});
