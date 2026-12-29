import { expect, test } from "@playwright/test";

test("redesigned homepage retains bilingual links and fits the viewport", async ({ page }) => {
  for (const locale of ["en", "de"] as const) {
    await page.goto(`/${locale}`);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(".hero-illustration svg")).toBeVisible();
    const artwork = await page.locator(".hero-illustration").boundingBox();
    expect(artwork).not.toBeNull();
    expect(artwork!.x).toBeGreaterThanOrEqual(0);
    expect(artwork!.x + artwork!.width).toBeLessThanOrEqual(page.viewportSize()!.width);
    await expect(page.locator(".nexus-core")).toHaveCount(0);
    await expect(page.locator(".concept-visual-label")).toContainText(locale === "de" ? "ILLUSTRATION / KONZEPT" : "ILLUSTRATIVE CONCEPT");
    await expect(page.locator(".home-services .service-card")).toHaveCount(6);
    await expect(page.locator(".ecosystem-item")).toHaveCount(7);
    await expect(page.locator(".hero-actions a").first()).toHaveAttribute("href", `/${locale}/contact`);
    await expect(page.locator(".hero-actions a").nth(1)).toHaveAttribute("href", `/${locale}/services`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(await page.locator(".ecosystem-item").evaluateAll((items) => items.every((item) => {
      const rect = item.getBoundingClientRect();
      return rect.left >= 0 && rect.right <= window.innerWidth;
    }))).toBe(true);
  }
});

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
  await expect(page.getByLabel("Project timeline")).toBeVisible();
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
  await page.getByLabel("Technology").selectOption({ label: "Web interface" });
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
  const industrySlugs = ["healthcare", "finance-fintech", "ecommerce-retail", "manufacturing", "logistics", "education", "professional-services", "technology-startups"];
  const pairs = [["", ""], ["about", "about"], ["contact", "contact"], ["services", "services"], ["projects", "projects"], ["projects/knowledge-assistant", "projects/knowledge-assistant"], ["industries", "industries"], ...industrySlugs.map((slug) => [`industries/${slug}`, `industries/${slug}`]), ...slugs.map(([en, de]) => [`services/${en}`, `services/${de}`])];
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
  expect(await sitemap.text()).toContain("https://example.com/de/industries/healthcare");
  const robots = await page.request.get("/robots.txt");
  expect(await robots.text()).toContain("https://example.com/sitemap.xml");
});

test("portfolio aliases and legal drafts", async ({ page }) => {
  const projectRedirect = await page.request.get("/portfolio/knowledge-assistant", { maxRedirects: 0 });
  expect(projectRedirect.status()).toBe(308);
  expect(projectRedirect.headers().location).toBe("/en/projects/knowledge-assistant");
  const listingRedirect = await page.request.get("/de/portfolio", { maxRedirects: 0 });
  expect(listingRedirect.status()).toBe(308);
  expect(listingRedirect.headers().location).toBe("/de/projects");
  await page.goto("/de/legal/privacy");
  await expect(page.getByRole("heading", { name: "Datenschutz", exact: true })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
