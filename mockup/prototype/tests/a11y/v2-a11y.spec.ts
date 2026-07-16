import AxeBuilder from "@axe-core/playwright";
import type { Result } from "axe-core";
import { expect, test, type Page } from "playwright/test";
import { hi } from "../../src/v2/i18n/hi";
import { gotoV2 } from "../helpers/v2";

const DEMO_PROJECTS = ["speaksprint", "orbitkit", "nimbus"] as const;

const WORKSPACE_ROUTES = [
  { label: hi.ws.rail.overview, heading: hi.ws.overview.commandTitle },
  { label: hi.ws.rail.findings, heading: hi.ws.findings.title },
  { label: hi.ws.rail.evidence, heading: hi.ws.evidence.title },
  { label: hi.ws.rail.audits, heading: hi.ws.audits.title },
  { label: hi.ws.rail.history, heading: hi.ws.history.title },
  { label: hi.ws.rail.data, heading: hi.ws.data.title },
] as const;

function formatViolations(violations: Result[]) {
  return violations
    .map((v) => `${v.id} (${v.impact}): ${v.help}\n  ${v.nodes.map((n) => n.target.join(" ")).join("\n  ")}`)
    .join("\n\n");
}

async function runAxeWcag(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(results.violations, formatViolations(results.violations)).toEqual([]);
}

async function runAxeBestPractice(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(["best-practice"]).analyze();
  expect(results.violations, formatViolations(results.violations)).toEqual([]);
}

async function openWorkspace(page: Page) {
  await gotoV2(page, "/", { reduceMotion: true });
  await page.getByTestId("v2-mkt-header").getByRole("button", { name: hi.site.ctaLogin }).click();
  await expect(page.locator("#v2-ws-main")).toBeVisible();
}

async function navigateToTryResults(page: Page) {
  await gotoV2(page, "/", { reduceMotion: true });
  await page.getByTestId("v2-site-cta-try").click();
  await page.getByRole("button", { name: hi.try.input.continue }).click();
  await page.getByRole("button", { name: hi.try.scope.run }).click();
  await expect(page.getByRole("heading", { level: 1, name: hi.try.results.title })).toBeVisible({
    timeout: 15000,
  });
}

async function navigateToAltCatalog(page: Page) {
  await navigateToTryResults(page);
  await page.getByRole("button", { name: hi.try.results.openAlt }).click();
  await expect(page.getByRole("heading", { level: 1, name: hi.alt.catalogTitle })).toBeVisible();
}

test.describe("V2 accessibility — WCAG 2 A/AA (full document)", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("SITE_HOME has zero axe violations", async ({ page }) => {
    await gotoV2(page, "/", { reduceMotion: true });
    await expect(page.getByTestId("v2-mkt-header")).toBeVisible();
    await runAxeWcag(page);
  });

  test("TRY results has zero axe violations", async ({ page }) => {
    await navigateToTryResults(page);
    await runAxeWcag(page);
  });

  test("ALT catalog has zero axe violations (full page)", async ({ page }) => {
    await navigateToAltCatalog(page);
    await runAxeWcag(page);
  });

  for (const route of WORKSPACE_ROUTES) {
    test(`workspace ${route.label} has zero axe violations (full page)`, async ({ page }) => {
      await openWorkspace(page);
      await page.getByRole("button", { name: route.label, exact: true }).first().click();
      await expect(page.getByRole("heading", { level: 1, name: route.heading })).toBeVisible();
      await runAxeWcag(page);
    });
  }

  for (const projectId of DEMO_PROJECTS) {
    test(`workspace overview (${projectId}) has zero axe violations (full page)`, async ({ page }) => {
      await openWorkspace(page);
      const projectName = hi.ws.projects[projectId].name;
      await page.getByRole("button", { name: new RegExp(projectName) }).click();
      await expect(page.locator(".v2-ma-app-header__title")).toContainText(projectName);
      await runAxeWcag(page);
    });
  }

  test("workspace overview scoped #v2-ws-main passes axe (additional)", async ({ page }) => {
    await openWorkspace(page);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .include("#v2-ws-main")
      .analyze();
    expect(results.violations, formatViolations(results.violations)).toEqual([]);
  });
});

test.describe("V2 accessibility — best practice", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("SITE_HOME has zero best-practice violations", async ({ page }) => {
    await gotoV2(page, "/", { reduceMotion: true });
    await expect(page.getByTestId("v2-mkt-header")).toBeVisible();
    await runAxeBestPractice(page);
  });

  test("workspace overview has zero best-practice violations", async ({ page }) => {
    await openWorkspace(page);
    await runAxeBestPractice(page);
  });
});
