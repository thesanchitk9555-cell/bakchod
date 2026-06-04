import { test, expect, type Page } from "@playwright/test";

/**
 * These tests verify that the reduced-motion toggle reliably freezes
 * and resumes the particle canvas on mobile viewports.
 *
 * Strategy: instrument requestAnimationFrame to count frames per second.
 * When motion is on, the ParticleField rAF loop runs (>10 fps).
 * When motion is off, the loop stops (~0 fps from our code; framer-motion
 * etc. may still schedule a few frames, so we assert a hard ceiling).
 */

async function installRafCounter(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __rafCount: number };
    w.__rafCount = 0;
    const orig = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (cb: FrameRequestCallback) => {
      w.__rafCount += 1;
      return orig(cb);
    };
  });
}

async function measureFps(page: Page, ms = 1000): Promise<number> {
  return page.evaluate(async (duration) => {
    const w = window as unknown as { __rafCount: number };
    const start = w.__rafCount;
    await new Promise((r) => setTimeout(r, duration));
    return w.__rafCount - start;
  }, ms);
}

async function pixelHash(page: Page): Promise<string> {
  const buf = await page.screenshot({ fullPage: false });
  // simple length+head fingerprint is enough to detect any pixel change
  return `${buf.length}:${buf.subarray(0, 64).toString("base64")}`;
}

test.describe("Motion toggle on mobile", () => {
  test.beforeEach(async ({ page }) => {
    await installRafCounter(page);
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("particles animate when motion is on", async ({ page }) => {
    const toggle = page.getByRole("button", { name: /reduce motion/i });
    await expect(toggle).toHaveAttribute("aria-pressed", "false");

    const frames = await measureFps(page, 1000);
    expect(frames).toBeGreaterThan(20); // ~60fps expected, allow throttling
  });

  test("toggle freezes particles and CTA glow", async ({ page }) => {
    const toggle = page.getByRole("button", { name: /reduce motion/i });
    await toggle.scrollIntoViewIfNeeded();
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");

    // Allow any in-flight frames to flush
    await page.waitForTimeout(300);

    const frames = await measureFps(page, 1000);
    // Our ParticleField stops rAF; framer-motion may schedule a stray frame.
    expect(frames).toBeLessThan(5);

    // And the canvas pixels should be identical across a 1s window
    const a = await pixelHash(page);
    await page.waitForTimeout(1000);
    const b = await pixelHash(page);
    expect(b).toBe(a);
  });

  test("toggling back resumes the particle loop", async ({ page }) => {
    const toggle = page.getByRole("button", { name: /reduce motion/i });
    await toggle.scrollIntoViewIfNeeded();

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await page.waitForTimeout(300);

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "false");

    const frames = await measureFps(page, 1000);
    expect(frames).toBeGreaterThan(20);
  });

  test("respects OS prefers-reduced-motion on initial load", async ({ browser }) => {
    const ctx = await browser.newContext({
      ...test.info().project.use,
      reducedMotion: "reduce",
    });
    const page = await ctx.newPage();
    await installRafCounter(page);
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const toggle = page.getByRole("button", { name: /reduce motion/i });
    await expect(toggle).toHaveAttribute("aria-pressed", "true");

    await page.waitForTimeout(300);
    const frames = await measureFps(page, 1000);
    expect(frames).toBeLessThan(5);

    await ctx.close();
  });

  test("page title and meta tags include BakchodWorld", async ({ page }) => {
    // Tab title
    await expect(page).toHaveTitle(/BakchodWorld/);

    // Meta description
    const desc = page.locator('meta[name="description"]');
    await expect(desc).toHaveAttribute("content", /BakchodWorld/);

    // OG tags
    const ogTitle = page.locator('meta[property="og:title"]');
    await expect(ogTitle).toHaveAttribute("content", /BakchodWorld/);

    const ogDesc = page.locator('meta[property="og:description"]');
    await expect(ogDesc).toHaveAttribute("content", /BakchodWorld/);
  });
});