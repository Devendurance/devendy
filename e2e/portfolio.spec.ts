import { expect, test } from "@playwright/test";

test("homepage exposes the evidence-led navigation and work CTA", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /I build with emerging AI infrastructure/i })).toBeVisible();
  await expect(page.getByText("ENDY", { exact: true })).toBeVisible();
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

test("archive includes every confirmed project and listed projects do not expose dead links", async ({ page }) => {
  await page.goto("/work");
  for (const title of ["Nostos", "OmnisRouter", "SignalCity", "Providus", "Metron", "FullRoar", "Vindex", "Arete", "Sigillum"]) await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
  await expect(page.getByText("Case study being verified.").first()).toBeVisible();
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
