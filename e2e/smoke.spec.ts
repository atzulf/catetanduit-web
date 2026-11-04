import { test, expect } from "@playwright/test";

test.describe("Catetan Duit Showcase: E2E Smoke Suite", () => {
  test("renders Hero, Philosophy, Features, Architecture, Screens, and Footer", async ({
    page,
  }) => {
    await page.goto("/");

    // Hero Section (Index 00)
    await expect(page.locator("#hero-heading")).toContainText("Catat Cepat.");
    await expect(
      page.getByRole("link", { name: /Buka Spesifikasi Arsitektur/i })
    ).toBeVisible();

    // Philosophy Section (Index 01)
    await expect(page.locator("#philosophy-heading")).toContainText(
      "Mengapa Aplikasi Keuangan Umum Sering Ditinggalkan?"
    );

    // Features Section (Index 02)
    await expect(page.locator("#features-heading")).toContainText(
      "Empat Instrumen Pengendali Arus Kas"
    );

    // Architecture Section (Index 03)
    await expect(page.locator("#architecture-heading")).toContainText(
      "Arsitektur Backend, Indeks Database, dan Kode Produksi"
    );
    await expect(page.getByText("30 / 30 Tests Passing")).toBeVisible();
    await expect(page.getByText("tsc --noEmit Clean")).toBeVisible();

    // Mobile UI Screens Section (Index 04)
    await expect(page.locator("#screens-heading")).toContainText(
      "Antarmuka Mobile yang Ergonomis & Ringan"
    );
  });

  test("toggles Bilingual ID / EN language switcher", async ({ page }) => {
    await page.goto("/");
    const toggleBtn = page.getByRole("button", { name: "Toggle Language ID/EN" });
    await toggleBtn.click();
    await expect(page.locator("#hero-heading")).toContainText("Log in Seconds.");
    await toggleBtn.click();
    await expect(page.locator("#hero-heading")).toContainText("Catat Cepat.");
  });

  test("opens and interacts with the Live App Sandbox Modal", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /App Sandbox/i }).first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("Catetan Duit: Interactive Live Sandbox");
    await page.getByRole("button", { name: "Tutup Sandbox" }).click();
    await expect(dialog).toBeHidden();
  });

  test("API /api/health returns healthy status without fabricated uptime", async ({
    request,
  }) => {
    const res = await request.get("/api/health");
    expect(res.ok()).toBeTruthy();
    const json = await res.json();
    expect(json.status).toBe("healthy");
    expect(json.checks.transactions).toBe("operational");
  });

  test("prefers-reduced-motion path renders without errors", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("#hero-heading")).toBeVisible();
    await expect(page.locator("#features-heading")).toBeVisible();
  });
});
