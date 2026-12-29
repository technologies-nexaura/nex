import { expect, test } from "@playwright/test";

test("localized navigation, service links and viewport fit", async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto("/de");
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const toggle = page.locator('button[aria-controls="main-navigation"]');
  if (await toggle.isVisible()) {
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.click();
  }
  await page.getByRole("navigation", { name: "Hauptnavigation" }).getByRole("link", { name: "Leistungen" }).click();
  await expect(page).toHaveURL(/\/de\/services$/);
  await page.getByRole("link", { name: /KI-Lösungen/ }).first().click();
  await expect(page).toHaveURL(/\/de\/services\/ki-loesungen$/);
  await expect(page.getByRole("heading", { name: "Praktische Anwendungsfälle" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await page.locator("img").evaluateAll((images) => images.every((image) => image.complete && image.naturalWidth > 0))).toBe(true);
  expect(errors, `${testInfo.project.name} page errors`).toEqual([]);
});

test("contact form validates required fields without sending", async ({ page }) => {
  await page.goto("/en/contact");
  const submit = page.getByRole("button", { name: "Send enquiry" });
  await expect(submit).toBeEnabled();
  await submit.click();
  await expect(page.getByText("Please enter a valid email address.")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("portfolio filters distinguish concepts from client projects", async ({ page }) => {
  await page.goto("/en/projects");
  await expect(page.getByText("CONCEPT – NOT CLIENT WORK", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Client projects", exact: true }).click();
  await expect(page.getByText("No projects have been published in this category yet.")).toBeVisible();
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.getByRole("link", { name: /Knowledge assistant concept/ })).toBeVisible();
});

test("localized pages have canonical and language metadata", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium-desktop");
  test.setTimeout(120000);
  const slugs = [
    ["ai-solutions", "ki-loesungen"], ["ai-automation", "ki-automatisierung"],
    ["cloud-solutions", "cloud-loesungen"], ["software-development", "softwareentwicklung"],
    ["media-design", "medien-design"], ["it-consulting", "it-beratung"],
  ];
  const pairs = [["", ""], ["about", "about"], ["contact", "contact"], ["services", "services"], ["projects", "projects"], ["projects/knowledge-assistant", "projects/knowledge-assistant"], ...slugs.map(([en, de]) => [`services/${en}`, `services/${de}`])];
  for (const [en, de] of pairs) {
    for (const locale of ["en", "de"] as const) {
      const path = `/${locale}${(locale === "en" ? en : de) ? `/${locale === "en" ? en : de}` : ""}`;
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://example.com${path}`);
      await expect(page.locator('link[hreflang="en"]')).toHaveAttribute("href", `https://example.com/en${en ? `/${en}` : ""}`);
      await expect(page.locator('link[hreflang="de"]')).toHaveAttribute("href", `https://example.com/de${de ? `/${de}` : ""}`);
      await expect(page.locator("h1")).toHaveCount(1);
    }
  }
  const sitemap = await page.request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("https://example.com/de/services/ki-loesungen");
  const robots = await page.request.get("/robots.txt");
  expect(await robots.text()).toContain("https://example.com/sitemap.xml");
});
