import { test, expect, devices } from "@playwright/test";

/**
 * Visual regression coverage for the BakchodWorld brand/header area.
 *
 * We snapshot just the <header> element on representative mobile and
 * desktop viewports so layout shifts to the logo, wordmark, nav, or
 * sign-in button are caught automatically.
 *
 * Snapshots are stored next to this file under
 *   brand-header.spec.ts-snapshots/
 * On first run Playwright writes the baseline; subsequent runs diff
 * against it. Update with `bun run test:e2e -- --update-snapshots`.
 */

const viewports = [
  { name: "mobile-small-375", use: { viewport: { width: 375, height: 812 } } },
  { name: "mobile-iphone-13", use: devices["iPhone 13"] },
  { name: "mobile-pixel-5", use: devices["Pixel 5"] },
  { name: "tablet-768", use: { viewport: { width: 768, height: 1024 } } },
  { name: "desktop-1280", use: { viewport: { width: 1280, height: 800 } } },
  { name: "desktop-1536", use: { viewport: { width: 1536, height: 864 } } },
] as const;

for (const vp of viewports) {
  test.describe(`Brand header — ${vp.name}`, () => {
    test.use(vp.use);

    test("header renders BakchodWorld brand correctly", async ({ page }) => {
      // Freeze animations so screenshots are deterministic.
      await page.addInitScript(() => {
        const style = document.createElement("style");
        style.textContent = `
          *, *::before, *::after {
            animation-duration: 0s !important;
            animation-delay: 0s !important;
            transition-duration: 0s !important;
            transition-delay: 0s !important;
          }
        `;
        document.documentElement.appendChild(style);
      });

      await page.goto("/");

      const header = page.locator("header").first();
      await expect(header).toBeVisible();

      // Sanity: brand wordmark is present and visible at this breakpoint.
      const brand = header.getByRole("link", { name: /BakchodWorld home/i });
      await expect(brand).toBeVisible();
      await expect(brand).toContainText(/bakchodworld/i);

      // Desktop-only primary nav should appear at >=768px.
      const width = page.viewportSize()?.width ?? 0;
      const primaryNav = page.getByRole("navigation", { name: /primary/i });
      if (width >= 768) {
        await expect(primaryNav).toBeVisible();
      } else {
        await expect(primaryNav).toBeHidden();
      }

      // Wait for fonts so glyph metrics are stable before snapshotting.
      await page.evaluate(() => document.fonts?.ready);

      await expect(header).toHaveScreenshot(`brand-header-${vp.name}.png`, {
        maxDiffPixelRatio: 0.02,
        animations: "disabled",
        caret: "hide",
      });
    });
  });
}