import { expect, test, type Page } from "playwright/test";
import { hi } from "../../src/v2/i18n/hi";
import { contrastRatio, parseColor, WHITE } from "../helpers/contrast";
import { gotoV2 } from "../helpers/v2";

const DEMO_PROJECTS = ["speaksprint", "orbitkit", "nimbus"] as const;
const MIN_CONTRAST = 4.5;

async function openWorkspace(page: Page) {
  await gotoV2(page, "/", { reduceMotion: true });
  await page.getByTestId("v2-mkt-header").getByRole("button", { name: hi.site.ctaLogin }).click();
  await expect(page.locator("#v2-ws-main")).toBeVisible();
}

test.describe("Project icon contrast", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  for (const projectId of DEMO_PROJECTS) {
    test(`${projectId} icon meets WCAG AA contrast with white text`, async ({ page }) => {
      await openWorkspace(page);
      const projectName = hi.ws.projects[projectId].name;
      await page.getByRole("button", { name: new RegExp(projectName) }).click();
      await expect(page.locator(".v2-ma-app-header__title")).toContainText(projectName);

      const selectors = [
        `.v2-ma-side-nav__project-icon.v2-ma-project-icon--${projectId}`,
        `.v2-ma-app-header__icon.v2-ma-project-icon--${projectId}`,
      ] as const;

      for (const selector of selectors) {
        const bgColor = await page.locator(selector).first().evaluate((el) => {
          return window.getComputedStyle(el).backgroundColor;
        });
        const bg = parseColor(bgColor);
        expect(bg, `${selector} background`).not.toBeNull();
        expect(contrastRatio(WHITE, bg!), `${selector} contrast`).toBeGreaterThanOrEqual(MIN_CONTRAST);
      }
    });
  }
});
