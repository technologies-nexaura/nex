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
    await expect(page.locator(".ecosystem-item")).toHaveCount(5);
    await expect(page.locator(".ecosystem-item-copy p")).toHaveCount(5);
    await expect(page.locator(".home-showcase")).toContainText(locale === "de" ? "AUSGEWÄHLTE ARBEIT" : "SELECTED WORK");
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

test("contact form submits the completed enquiry and reports acknowledgement status", async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/turnstile/v0/api.js*", (route) => route.fulfill({
    contentType: "application/javascript",
    body: `window.turnstile = { render: function(element, options) { setTimeout(function() { options.callback("test-token"); }, 0); return "test-widget"; }, reset: function() {}, remove: function() {} }; window.onloadTurnstileCallback();`,
  }));
  let submitted: Record<string, unknown> | undefined;
  await page.route("**/api/contact", async (route) => {
    submitted = route.request().postDataJSON();
    await route.fulfill({ json: { success: true, acknowledged: false } });
  });
  await page.goto("/en/contact");
  await page.getByLabel("Full name").fill("Jane Smith");
  await page.getByLabel("Business email").fill("jane@example.com");
  await page.getByLabel("Company").fill("Example company");
  await page.getByLabel("Country").fill("Germany");
  await page.getByLabel("Service required").selectOption("ai-solutions");
  await page.getByLabel("Estimated project budget").selectOption("2500-5000");
  await page.getByLabel("Project timeline").selectOption("flexible");
  await page.getByLabel("Project description").fill("We need help organizing our internal knowledge.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("status")).toContainText("couldn't confirm the acknowledgement email");
  expect(submitted).toMatchObject({ name: "Jane Smith", email: "jane@example.com", company: "Example company", country: "Germany", service: "ai-solutions", budget: "2500-5000", timeline: "flexible", consent: true, consentVersion: "2026-12-30", locale: "en", token: "test-token" });
  await expect(page.getByLabel("Full name")).toHaveValue("");
});

test("German contact form preserves input when delivery is unconfirmed", async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/turnstile/v0/api.js*", (route) => route.fulfill({
    contentType: "application/javascript",
    body: `window.turnstile = { render: function(element, options) { setTimeout(function() { options.callback("test-token"); }, 0); return "test-widget"; }, reset: function() {}, remove: function() {} }; window.onloadTurnstileCallback();`,
  }));
  await page.route("**/api/contact", (route) => route.fulfill({ status: 502, json: { code: "DELIVERY_UNCONFIRMED" } }));
  await page.goto("/de/contact");
  await page.getByLabel("Vollständiger Name").fill("Alex Beispiel");
  await page.getByLabel("Geschäftliche E-Mail-Adresse").fill("alex@example.com");
  await page.getByLabel("Land", { exact: true }).fill("Deutschland");
  await page.getByLabel("Gewünschte Leistung").selectOption("ai-solutions");
  await page.getByLabel("Geschätztes Projektbudget").selectOption("2500-5000");
  await page.getByLabel("Projektzeitplan").selectOption("flexible");
  await page.getByLabel("Projektbeschreibung").fill("Wir möchten unsere internen Abläufe verbessern.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Anfrage senden" }).click();
  await expect(page.getByRole("status")).toContainText("Sendestatus konnte nicht bestätigt werden");
  await expect(page.getByLabel("Vollständiger Name")).toHaveValue("Alex Beispiel");
});

test("portfolio filters distinguish concepts from client projects", async ({ page }) => {
  await page.goto("/en/projects");
  await expect(page.getByText("CONCEPT – NOT CLIENT WORK", { exact: false })).toHaveCount(5);
  for (const name of ["Client projects", "Internal projects", "Experimental prototypes"]) {
    await page.getByRole("button", { name, exact: true }).click();
    await expect(page.getByRole("status")).toContainText("No projects match the selected filters.");
  }
  await page.getByRole("button", { name: "Concept projects", exact: true }).click();
  await expect(page.locator(".project-grid .project-card")).toHaveCount(5);
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByLabel("Category").selectOption({ label: "AI / KNOWLEDGE MANAGEMENT" });
  await expect(page.locator(".project-grid .project-card")).toHaveCount(1);
  await page.getByLabel("Technology").selectOption({ label: "Web interface" });
  await expect(page.locator(".project-grid .project-card")).toHaveCount(1);
  await page.getByLabel("Technology").selectOption({ label: "Workflow orchestration" });
  await expect(page.getByRole("status")).toBeVisible();
  await page.getByLabel("Technology").selectOption({ label: "Web interface" });
  await page.getByRole("link", { name: /Knowledge assistant concept/ }).click();
  await expect(page).toHaveURL(/\/en\/projects\/knowledge-assistant$/);
  await expect(page.getByText("CONCEPT – NOT CLIENT WORK", { exact: true })).toBeVisible();
});

test("engagement models are available in both languages", async ({ page }) => {
  for (const [locale, titles] of [
    ["en", ["Fixed-Scope Projects", "Dedicated Development Resources", "Technical Consulting", "Ongoing Support & Maintenance"]],
    ["de", ["Projekte mit festem Umfang", "Dedizierte Entwicklungsressourcen", "Technische Beratung", "Laufender Support & Wartung"]],
  ] as const) {
    await page.goto(`/${locale}/about`);
    for (const title of titles) await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: locale === "de" ? "Zusammenarbeit besprechen" : "Discuss an engagement" })).toHaveCount(4);
  }
});

test("language switch preserves localized service routes and concept details", async ({ page }) => {
  await page.goto("/en/services/ai-solutions");
  const toggle = page.locator('button[aria-controls="main-navigation"]');
  if (await toggle.isVisible()) await toggle.click();
  await page.getByRole("link", { name: "Deutsch" }).click();
  await expect(page).toHaveURL(/\/de\/services\/ki-loesungen$/);
  if (await toggle.isVisible()) await toggle.click();
  await page.getByRole("link", { name: "English", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/services\/ai-solutions$/);
  await page.goto("/en/projects/knowledge-assistant");
  await expect(page.getByText("CONCEPT – NOT CLIENT WORK", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Architecture overview" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Key features" })).toBeVisible();
  await page.goto("/de/projects/knowledge-assistant");
  await expect(page.getByRole("heading", { name: "Architekturüberblick" })).toBeVisible();
});

test("service, project, industry and legal pages fit the viewport in both languages", async ({ page }) => {
  const serviceSlugs = {
    en: ["ai-solutions", "ai-automation", "cloud-solutions", "software-development", "media-design", "it-consulting"],
    de: ["ki-loesungen", "ki-automatisierung", "cloud-loesungen", "softwareentwicklung", "medien-design", "it-beratung"],
  };
  const projectSlugs = ["knowledge-assistant", "job-search-platform", "process-automation", "cloud-modernisation", "ecommerce-platform"];
  const industrySlugs = ["healthcare", "finance-fintech", "ecommerce-retail", "manufacturing", "logistics", "education", "professional-services", "technology-startups"];
  test.setTimeout(180000);
  for (const locale of ["en", "de"] as const) {
    const paths = ["/about", "/contact", "/services", "/projects", "/industries", "/legal/imprint", "/legal/privacy", "/legal/cookies", ...serviceSlugs[locale].map((slug) => `/services/${slug}`), ...projectSlugs.map((slug) => `/projects/${slug}`), ...industrySlugs.map((slug) => `/industries/${slug}`)];
    for (const path of paths) {
      const response = await page.goto(`/${locale}${path}`);
      expect(response?.status(), `/${locale}${path}`).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `/${locale}${path}`).toBe(true);
    }
  }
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
  const projectSlugs = ["knowledge-assistant", "job-search-platform", "process-automation", "cloud-modernisation", "ecommerce-platform"];
  const pairs = [["", ""], ["about", "about"], ["contact", "contact"], ["services", "services"], ["projects", "projects"], ...projectSlugs.map((slug) => [`projects/${slug}`, `projects/${slug}`]), ["industries", "industries"], ...industrySlugs.map((slug) => [`industries/${slug}`, `industries/${slug}`]), ...slugs.map(([en, de]) => [`services/${en}`, `services/${de}`])];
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
