import { expect, test } from "@playwright/test";

test("homepage exposes the evidence-led navigation and work CTA", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /I build with emerging AI infrastructure/i })).toBeVisible();
  await expect(page.getByText("ENDURANCE UDOH", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Endurance Udoh home" })).toBeVisible();
  await expect(page.getByText("A small, deliberate set of projects I have worked on. The archive keeps the full record of everything I have built.", { exact: true })).toBeVisible();
  await expect(page.getByText("PRs, SDK work, tutorials, tooling, research, and DX fixes I have worked on live here.", { exact: true })).toBeVisible();
  await expect(page.getByText("AI INFRASTRUCTURE", { exact: true })).toBeVisible();
  await expect(page.getByText("AGENTIC SYSTEMS", { exact: true })).toBeVisible();
  await expect(page.getByText("DEVELOPER ADOPTION", { exact: true })).toBeVisible();
  await expect(page.locator(".hero-section img")).toHaveCount(0);
  await expect(page.getByRole("link", { name: /View all work/i })).toHaveAttribute("href", "/work");
  await expect(page.locator(".hero-section").getByRole("link", { name: /See the work/i })).toHaveCount(1);
  const ctaBox = await page.locator(".hero-section").getByRole("link", { name: /See the work/i }).boundingBox();
  expect(ctaBox?.height).toBeGreaterThanOrEqual(44);
  await expect(page.getByRole("link", { name: "Contributions" })).toBeVisible();
});

test("featured work is a selectable stack with verified live links", async ({ page }) => {
  await page.goto("/");
  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(5);
  await expect(page.getByRole("tabpanel")).toHaveAttribute("data-project-slug", "nostos");

  for (const [number, slug, title, href] of [
    ["01", "nostos", "Nostos", "https://www.usenostos.xyz/"],
    ["02", "omnisrouter", "OmnisRouter", "https://useomnis.vercel.app/"],
    ["03", "signalcity", "SignalCity", "https://cmcsignalcity.vercel.app/"],
    ["04", "providus", "Providus", "https://useprovidus.vercel.app/"],
    ["05", "metron", "Metron", "https://usemetron.vercel.app/"],
  ] as const) {
    await page.getByRole("tab", { name: `Project ${number}, ${title}` }).click();
    await expect(page.getByRole("tabpanel")).toHaveAttribute("data-project-slug", slug);
    await expect(page.getByRole("tabpanel").getByRole("img")).toBeVisible();
    const projectLink = page.getByRole("tabpanel").getByRole("link", { name: /View project/i });
    await expect(projectLink).toHaveAttribute("href", href);
    await expect(projectLink).toHaveAttribute("target", "_blank");
    await expect(projectLink).toHaveAttribute("rel", "noopener noreferrer");
  }
  await expect(page.locator(".project-stack-sheet-back-1")).toContainText("Providus");
});

test("featured work supports keyboard selection and keeps only the active panel actionable", async ({ page }) => {
  await page.goto("/");
  const firstTab = page.getByRole("tab", { name: "Project 01, Nostos" });
  await firstTab.focus();
  await firstTab.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Project 02, OmnisRouter" })).toBeFocused();
  await expect(page.getByRole("tabpanel")).toHaveAttribute("data-project-slug", "omnisrouter");
  await expect(page.getByRole("tabpanel").getByRole("link", { name: /View project/i })).toHaveCount(1);
  await expect(page.locator(".project-stack-sheet-back a")).toHaveCount(0);
});

test("hero stays within the viewport and respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1440, 1024, 768, 390, 360]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.getByRole("heading", { name: /I build with emerging AI infrastructure/i })).toBeVisible();
    await expect(page.getByRole("tabpanel")).toBeVisible();
  }
});

test("featured work remains readable at 200 percent zoom", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.evaluate(() => { document.documentElement.style.zoom = "2"; });
  await expect(page.getByRole("tab", { name: "Project 01, Nostos" })).toBeVisible();
  await expect(page.getByRole("tabpanel")).toBeVisible();
});

test("archive presents verified screenshots and truthful pending states", async ({ page }) => {
  await page.goto("/work");
  await expect(page.getByRole("heading", { name: "Products, websites & hackathon builds" })).toBeVisible();
  for (const title of ["Nostos", "OmnisRouter", "SignalCity", "Providus", "Metron", "FullRoar", "Vindex", "Arete", "Sigillum"]) await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
  await expect(page.locator(".project-showcase-card")).toHaveCount(9);
  await expect(page.locator(".project-gallery-frame img")).toHaveCount(5);
  await expect(page.locator(".project-gallery-fallback")).toHaveCount(4);
  await expect(page.getByRole("link", { name: /View live project/i })).toHaveCount(5);
  for (const [slug, href] of [
    ["nostos", "https://www.usenostos.xyz/"],
    ["omnisrouter", "https://useomnis.vercel.app/"],
    ["signalcity", "https://cmcsignalcity.vercel.app/"],
    ["providus", "https://useprovidus.vercel.app/"],
    ["metron", "https://usemetron.vercel.app/"],
  ] as const) {
    const card = page.locator(`[data-project-slug="${slug}"]`);
    const link = card.getByRole("link", { name: /View live project/i });
    await expect(card.getByRole("img")).toBeVisible();
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
  for (const slug of ["fullroar", "vindex", "arete", "sigillum"]) {
    const card = page.locator(`[data-project-slug="${slug}"]`);
    await expect(card.getByText("Visual being prepared")).toBeVisible();
    await expect(card.getByRole("link", { name: /View live project/i })).toHaveCount(0);
  }
  const desktopColumns = await page.locator(".archive-grid").evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length);
  expect(desktopColumns).toBe(2);
});

test("archive collapses cleanly on mobile and at 200 percent zoom", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/work");
  const mobileColumns = await page.locator(".archive-grid").evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length);
  expect(mobileColumns).toBe(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.evaluate(() => { document.documentElement.style.zoom = "2"; });
  await expect(page.locator(".project-showcase-card").first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390 * 2);
});

test("mobile navigation is keyboard reachable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open navigation" });
  await toggle.focus();
  await expect(toggle).toBeFocused();
  await toggle.press("Enter");
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
});
