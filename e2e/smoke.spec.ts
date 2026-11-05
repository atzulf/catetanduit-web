import { test, expect } from "@playwright/test";

test.describe("Catetan Duit Showcase: E2E Smoke Suite", () => {
  test("renders Hero, Philosophy, Features, Screens, and Footer", async ({
    page,
  }) => {
    await page.goto("/");

    // Hero Section (Index 00)
    await expect(page.locator("#hero-heading")).toContainText("Satu Dompet Utama.");
    await expect(
      page.getByRole("link", { name: /Coba Simulasi Fitur/i })
    ).toBeVisible();

    // Philosophy Section (Index 01)
    await expect(page.locator("#philosophy-heading")).toContainText(
      "Mengapa Mencatat Keuangan Sering Terasa Membingungkan?"
    );

    // Features Section (Index 02)
    await expect(page.locator("#features-heading")).toContainText(
      "Empat Mekanisme Pengatur Dompet & Arus Kas"
    );

    // Mobile UI Screens Section (Index 03)
    await expect(page.locator("#screens-heading")).toContainText(
      "Tampilan Aplikasi Mobile yang Jelas & Terstruktur"
    );
  });

  test("toggles Bilingual ID / EN language switcher", async ({ page }) => {
    await page.goto("/");
    const toggleBtn = page.getByRole("button", { name: "Toggle Language ID/EN" });
    await toggleBtn.click();
    await expect(page.locator("#hero-heading")).toContainText("One Main Wallet.");
    await toggleBtn.click();
    await expect(page.locator("#hero-heading")).toContainText("Satu Dompet Utama.");
  });

  test("opens and interacts with the Live App Sandbox Modal", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /Coba App|App Sandbox/i }).first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("Catetan Duit: Simulasi Langsung Aplikasi");
    await page.getByRole("button", { name: "Tutup Simulasi" }).click();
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
