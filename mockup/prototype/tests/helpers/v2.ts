import { expect, type Page, type Request } from "playwright/test";

export const LOCALE_STORAGE_KEY = "surfacely.prototype.locale.v3";
export const MOTION_STORAGE_KEY = "surfacely.prototype.reduceMotion";

export type GotoOptions = {
  experience?: string;
  locale?: "hi" | "tr" | "enIn";
  market?: string;
  priceCell?: string;
  reduceMotion?: boolean;
  v2debug?: string;
  viewport?: { width: number; height: number };
};

export type PageDiagnostics = {
  consoleErrors: string[];
  pageErrors: string[];
  requestFailures: string[];
  externalRequests: string[];
};

const ALLOWED_HOSTS = new Set(["127.0.0.1", "localhost"]);

function isAllowedRequest(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "data:" || parsed.protocol === "blob:") return true;
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return true;
    return ALLOWED_HOSTS.has(parsed.hostname);
  } catch {
    return true;
  }
}

/** Attach listeners that collect console, page, and network diagnostics. */
export function attachPageDiagnostics(page: Page): PageDiagnostics {
  const diagnostics: PageDiagnostics = {
    consoleErrors: [],
    pageErrors: [],
    requestFailures: [],
    externalRequests: [],
  };

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      diagnostics.consoleErrors.push(msg.text());
    }
  });

  page.on("pageerror", (err) => {
    diagnostics.pageErrors.push(String(err));
  });

  page.on("requestfailed", (req: Request) => {
    diagnostics.requestFailures.push(`${req.method()} ${req.url()} — ${req.failure()?.errorText ?? "failed"}`);
  });

  page.on("request", (req: Request) => {
    if (!isAllowedRequest(req.url())) {
      diagnostics.externalRequests.push(`${req.method()} ${req.url()}`);
    }
  });

  return diagnostics;
}

export function assertCleanDiagnostics(diagnostics: PageDiagnostics): void {
  expect(diagnostics.consoleErrors, `console errors: ${diagnostics.consoleErrors.join("; ")}`).toEqual([]);
  expect(diagnostics.pageErrors, `page errors: ${diagnostics.pageErrors.join("; ")}`).toEqual([]);
  expect(diagnostics.requestFailures, `request failures: ${diagnostics.requestFailures.join("; ")}`).toEqual([]);
  expect(
    diagnostics.externalRequests,
    `external requests: ${diagnostics.externalRequests.join("; ")}`,
  ).toEqual([]);
}

const INDIA_LOCALE_KEY = "surfacely.prototype.locale.india.v1";

/** Navigate to the app with optional experience/locale prefs seeded in localStorage. */
export async function gotoV2(page: Page, path = "/", options: GotoOptions = {}): Promise<void> {
  if (options.viewport) {
    await page.setViewportSize(options.viewport);
  }

  await page.addInitScript(
    ({ localeKey, motionKey, indiaLocaleKey, locale, market, reduceMotion }) => {
      if (market === "in" && (locale === "enIn" || locale === "hi")) {
        localStorage.setItem(indiaLocaleKey, locale);
      } else if (locale === "enIn") {
        localStorage.setItem(indiaLocaleKey, "enIn");
      } else if (locale) {
        localStorage.setItem(localeKey, locale);
      }
      if (reduceMotion !== undefined) {
        localStorage.setItem(motionKey, String(reduceMotion));
      }
    },
    {
      localeKey: LOCALE_STORAGE_KEY,
      motionKey: MOTION_STORAGE_KEY,
      indiaLocaleKey: INDIA_LOCALE_KEY,
      locale: options.locale ?? "hi",
      market: options.market ?? "",
      reduceMotion: options.reduceMotion ?? true,
    },
  );

  const params = new URLSearchParams();
  if (options.experience) params.set("experience", options.experience);
  if (options.v2debug) params.set("v2debug", options.v2debug);
  if (options.market) params.set("market", options.market);
  if (options.priceCell) params.set("priceCell", options.priceCell);
  const qs = params.toString();
  const url = qs ? `${path}?${qs}` : path;
  await page.goto(url, { waitUntil: "networkidle" });
}

/** Assert visible header controls are fully inside the viewport. */
export async function assertHeaderControlsInViewport(page: Page): Promise<void> {
  const header = page.getByTestId("v2-mkt-header");
  await expect(header).toBeVisible();

  const viewport = page.viewportSize();
  if (!viewport) throw new Error("viewport size unavailable");

  const controls = header.locator("button, a[href]");
  const count = await controls.count();

  for (let i = 0; i < count; i++) {
    const control = controls.nth(i);
    if (!(await control.isVisible())) continue;

    const box = await control.boundingBox();
    expect(box, `control index ${i} has no bounding box`).not.toBeNull();
    expect(box!.width, `control index ${i} width`).toBeGreaterThan(0);
    expect(box!.height, `control index ${i} height`).toBeGreaterThan(0);
    expect(box!.x, `control index ${i} left`).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width, `control index ${i} right`).toBeLessThanOrEqual(viewport.width + 0.5);
  }

  const cta = page.getByTestId("v2-site-cta-try");
  await expect(cta).toBeVisible();
  const ctaBox = await cta.boundingBox();
  expect(ctaBox).not.toBeNull();
  expect(ctaBox!.x + ctaBox!.width).toBeLessThanOrEqual(viewport.width + 0.5);
}

/** Assert no horizontal document overflow. */
export async function assertNoHorizontalOverflow(page: Page): Promise<void> {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  );
  expect(overflow).toBe(false);
}
