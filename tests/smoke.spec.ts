import { test, expect } from "@playwright/test";

const BASE = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3847";

test.describe("Flexibly smoke", () => {
  test("home loads", async ({ page }) => {
    await page.goto(BASE, { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("banner").getByRole("link", { name: "Help now" })).toBeVisible({
      timeout: 15_000,
    });
    await expect(page.getByText("Practice scenes")).toBeVisible({ timeout: 15_000 });
  });

  test("body scan has slider", async ({ page }) => {
    await page.goto(`${BASE}/practice/body-scan`, { waitUntil: "networkidle" });
    await expect(page.getByText("Body scan", { exact: true })).toBeVisible();
    await expect(page.getByText(/toes → head/i)).toBeVisible();
  });

  test("spotlight has feeling input", async ({ page }) => {
    await page.goto(`${BASE}/practice/spotlight`);
    await expect(page.getByLabel(/What feeling is here/i)).toBeVisible();
  });

  test("help chooser starts anchor", async ({ page }) => {
    await page.goto(`${BASE}/help`);
    await expect(page.getByRole("button", { name: /Start recommended anchor/i })).toBeVisible();
  });
});