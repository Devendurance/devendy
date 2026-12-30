import { expect, test, type BrowserContext, type Page } from "@playwright/test";

test("homepage exposes the evidence-led navigation and work CTA", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "I build with emerging AI and creative APIs, from media experiments to systems people can inspect." })).toBeVisible();
  await expect(page.getByText("ENDURANCE UDOH", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Endurance Udoh home" })).toBeVisible();
  await expect(page.getByText("CREATIVE ENGINEER / CREATIVE TECHNOLOGIST", { exact: true })).toBeVisible();
  await expect(page.getByText("The work ranges from payment flows and market interfaces to AI agents, games, and interactive prototypes. Five projects are featured here, with 20 listed projects in the archive. These are project entries, not full case studies.", { exact: true })).toBeVisible();
  await expect(page.getByText("The other half is making the path usable for someone else. This archive includes 17 contributions: an upstream TelePi v0.5.0 contribution, guides, reviews, build logs, AI generations, and games that show what happened when a tool met a real task.", { exact: true })).toBeVisible();
  await expect(page.getByText("AI + CREATIVE APIS", { exact: true })).toBeVisible();
  await expect(page.getByText("GAMES + INTERACTIVE PROTOTYPES", { exact: true })).toBeVisible();
  await expect(page.getByText("DEMO FILMS + BREAKDOWNS", { exact: true })).toBeVisible();
  await expect(page.getByText("AI INFRASTRUCTURE + DEVELOPER TOOLS", { exact: true })).toBeVisible();
  await expect(page.getByText("20 LISTED PROJECTS / 5 FEATURED", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Creative work with an engineering spine." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Build the thing. Find the edge. Show the path." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The build is only half the work." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Building something worth showing?" })).toBeVisible();
  await expect(page.locator(".hero-section img")).toHaveCount(0);
  await expect(page.getByRole("link", { name: /View all work/i })).toHaveAttribute("href", "/work");
  await expect(page.locator(".hero-section").getByRole("link", { name: /See the work/i })).toHaveCount(1);
  const ctaBox = await page.locator(".hero-section").getByRole("link", { name: /See the work/i }).boundingBox();
  expect(ctaBox?.height).toBeGreaterThanOrEqual(44);
  await expect(page.getByRole("link", { name: "Contributions", exact: true })).toBeVisible();
  await expect(page.locator(".contribution-strip-item")).toHaveCount(3);
  await expect(page.locator(".contribution-strip-item").first().locator("p.annotation")).toHaveText("OPEN SOURCE · 2026");
  await expect(page.locator('link[rel="icon"]').first()).toHaveAttribute("href", "/favicon.ico");
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute("href", "/apple-touch-icon.png");
  await expect(page.locator(".site-footer").getByRole("link", { name: "X" })).toHaveAttribute("href", "https://x.com/geniusendy");
});

test("about page presents the creative engineering story with its three CTAs", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByText("ABOUT / CREATIVE ENGINEERING", { exact: true })).toBeVisible();
  await expect(page.getByText("THE SHORT VERSION", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "I build with new tools until they become something people can see, use, or learn from." })).toBeVisible();
  await expect(page.getByText("I am Endy, a creative engineer working with emerging AI and creative APIs. My work moves through image, video, audio, agent, and MCP tools, then lands as prototypes, games, demos, breakdowns, and guides.", { exact: true })).toBeVisible();
  await expect(page.getByText("The creative surface is the entry point, not the whole story. Underneath it is engineering work across AI infrastructure, Web3, RWA, DeFi, and fintech. That depth matters because a compelling demo still has to survive APIs, state, failure modes, deployment, and the constraints of the tools available.", { exact: true })).toBeVisible();
  await expect(page.getByText("DevRel is how the work travels. I publish guides, reviews, build logs, AI generations, open-source contributions, and game experiments so another developer can see what happened, where it broke, and what to try next. I am building toward creative engineering and creative technology roles inside AI media or AI infrastructure labs.", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Start with a real artifact." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Stay close to the sharp edge." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Teach from what happened." })).toBeVisible();
  const actions = page.locator(".about-actions");
  await expect(actions.getByRole("link", { name: "See the work" })).toHaveAttribute("href", "/work");
  await expect(actions.getByRole("link", { name: "Browse contributions" })).toHaveAttribute("href", "/contributions");
  await expect(actions.getByRole("link", { name: "Start a conversation" })).toHaveAttribute("href", "/contact");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1440);
});

test("featured work is a selectable stack with verified live links", async ({ page }) => {
  await page.goto("/");
  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(5);
  await expect(page.getByRole("tabpanel")).toHaveAttribute("data-project-slug", "nostos");

  for (const [number, slug, title, href] of [
    ["01", "nostos", "Nostos", "https://www.usenostos.xyz/"],
    ["02", "league-of-sorcerers", "League of Sorcerers", "https://geniusendy.itch.io/league-of-sorcerers"],
    ["03", "signalcity", "SignalCity", "https://cmcsignalcity.vercel.app/"],
    ["04", "chog-royale", "CHog Royale", "https://chogroyale.vercel.app/"],
    ["05", "minerva-empire", "Minerva Empire", "https://opengame.io/@geniusendy/minerva-empire"],
  ] as const) {
    await page.getByRole("tab", { name: `Project ${number}, ${title}` }).click();
    await expect(page.getByRole("tabpanel")).toHaveAttribute("data-project-slug", slug);
    await expect(page.getByRole("tabpanel").getByRole("img")).toBeVisible();
    const projectLink = page.getByRole("tabpanel").getByRole("link", { name: /View project/i });
    await expect(projectLink).toHaveAttribute("href", href);
    await expect(projectLink).toHaveAttribute("target", "_blank");
    await expect(projectLink).toHaveAttribute("rel", "noopener noreferrer");
    await expect(page.getByRole("tabpanel").getByText("Live site verified")).toBeVisible();
    await expect(page.getByRole("tabpanel").getByText(`selected work / ${number}`, { exact: true })).toBeVisible();

    const proofUrl = slug === "signalcity"
      ? "https://x.com/geniusendy/status/2079227318409601227?s=20"
      : undefined;
    const ribbon = page.getByRole("tabpanel").getByRole("link", { name: new RegExp(`Hackathon Winner, view proof for ${title}`) });
    await expect(ribbon).toHaveCount(proofUrl ? 1 : 0);
    if (proofUrl) {
      await expect(ribbon).toHaveAttribute("href", proofUrl);
      await expect(ribbon).toHaveAttribute("target", "_blank");
      await expect(ribbon).toHaveAttribute("rel", "noopener noreferrer");
    }
  }
  await expect(page.locator(".project-stack-sheet-back-1")).toContainText("CHog Royale");
});

test("featured work supports keyboard selection and keeps only the active panel actionable", async ({ page }) => {
  await page.goto("/");
  const firstTab = page.getByRole("tab", { name: "Project 01, Nostos" });
  await firstTab.focus();
  await firstTab.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Project 02, League of Sorcerers" })).toBeFocused();
  await expect(page.getByRole("tabpanel")).toHaveAttribute("data-project-slug", "league-of-sorcerers");
  await expect(page.getByRole("tabpanel").getByRole("link", { name: /View project/i })).toHaveCount(1);
  await expect(page.locator(".project-stack-sheet-back a")).toHaveCount(0);
});

test("hero stays within the viewport and respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1440, 1024, 768, 390, 360]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.getByRole("heading", { name: "I build with emerging AI and creative APIs, from media experiments to systems people can inspect." })).toBeVisible();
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
  const allTitles = ["Nostos", "League of Sorcerers", "SignalCity", "CHog Royale", "Minerva Empire", "OmnisRouter", "Providus", "Metron", "JanusLabs", "Vawch", "Solyn", "Pluvio", "TERRAVEIN", "Steady", "Anghkooey", "Reflex", "FullRoar", "Vindex", "Arete", "Sigillum"];
  for (const title of allTitles) await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
  await expect(page.locator(".project-showcase-card")).toHaveCount(20);
  await expect(page.locator(".project-gallery-frame img")).toHaveCount(19);
  await expect(page.locator(".project-gallery-fallback")).toHaveCount(1);
  await expect(page.getByRole("link", { name: /View live project/i })).toHaveCount(18);
  await expect(page.getByRole("link", { name: /Hackathon Winner, view proof for/i })).toHaveCount(2);
  for (const [slug, href] of [
    ["omnisrouter", "https://x.com/geniusendy/status/2067828697135009982?s=20"],
    ["signalcity", "https://x.com/geniusendy/status/2079227318409601227?s=20"],
  ] as const) {
    const card = page.locator(`[data-project-slug="${slug}"]`);
    const ribbon = card.getByRole("link", { name: /Hackathon Winner, view proof for/i });
    await expect(ribbon).toHaveAttribute("href", href);
    await expect(ribbon).toHaveAttribute("target", "_blank");
    await expect(ribbon).toHaveAttribute("rel", "noopener noreferrer");
    await ribbon.hover();
    await expect(ribbon.locator(".project-award-ribbon-proof")).toHaveCSS("opacity", "1");
    await ribbon.focus();
    await expect(ribbon.locator(".project-award-ribbon-proof")).toHaveCSS("opacity", "1");
  }
  for (const slug of ["nostos", "league-of-sorcerers", "chog-royale", "minerva-empire", "providus", "metron", "januslabs", "vawch", "solyn", "pluvio", "terravein", "steady", "anghkooey", "reflex", "fullroar", "vindex", "arete", "sigillum"]) {
    await expect(page.locator(`[data-project-slug="${slug}"]`).getByRole("link", { name: /Hackathon Winner, view proof for/i })).toHaveCount(0);
  }
  for (const [slug, href] of [
    ["nostos", "https://www.usenostos.xyz/"],
    ["league-of-sorcerers", "https://geniusendy.itch.io/league-of-sorcerers"],
    ["signalcity", "https://cmcsignalcity.vercel.app/"],
    ["chog-royale", "https://chogroyale.vercel.app/"],
    ["minerva-empire", "https://opengame.io/@geniusendy/minerva-empire"],
    ["omnisrouter", "https://useomnis.vercel.app/"],
    ["providus", "https://useprovidus.vercel.app/"],
    ["metron", "https://usemetron.vercel.app/"],
    ["januslabs", "https://januslabs.vercel.app/"],
    ["vawch", "https://tryvawch.vercel.app/"],
    ["solyn", "https://trysolyn.vercel.app/"],
    ["pluvio", "https://usepluvio.vercel.app/"],
    ["terravein", "https://devendurance.github.io/terra-vein/"],
    ["steady", "https://devendurance.github.io/steady/"],
    ["anghkooey", "https://anghkooey.vercel.app/"],
    ["reflex", "https://tryreflex.vercel.app/"],
    ["vindex", "https://usevindex.vercel.app/"],
    ["sigillum", "https://usesigillum.vercel.app/"],
  ] as const) {
    const card = page.locator(`[data-project-slug="${slug}"]`);
    const link = card.getByRole("link", { name: /View live project/i });
    await expect(card.getByRole("img")).toBeVisible();
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
  for (const slug of ["arete"]) {
    const card = page.locator(`[data-project-slug="${slug}"]`);
    await expect(card.getByText("Visual being prepared")).toBeVisible();
    await expect(card.getByRole("link", { name: /View live project/i })).toHaveCount(0);
  }
  const fullroar = page.locator('[data-project-slug="fullroar"]');
  await expect(fullroar.getByRole("img")).toBeVisible();
  await expect(fullroar.getByRole("link", { name: /View live project/i })).toHaveCount(0);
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

test("winner ribbons keep a usable target across archive breakpoints", async ({ page }) => {
  for (const width of [1440, 1024, 768, 390, 360]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/work");
    for (const slug of ["omnisrouter", "signalcity"]) {
      const ribbon = page.locator(`[data-project-slug="${slug}"]`).getByRole("link", { name: /Hackathon Winner, view proof for/i });
      const box = await ribbon.boundingBox();
      expect(box?.width).toBeGreaterThanOrEqual(44);
      expect(box?.height).toBeGreaterThanOrEqual(44);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test("verified archive screenshots open a scrollable, focus-restoring preview", async ({ page }) => {
  await page.goto("/work");
  const cardsWithVisuals: [string, string][] = [
    ["nostos", "Nostos"],
    ["league-of-sorcerers", "League of Sorcerers"],
    ["signalcity", "SignalCity"],
    ["chog-royale", "CHog Royale"],
    ["minerva-empire", "Minerva Empire"],
    ["omnisrouter", "OmnisRouter"],
    ["providus", "Providus"],
    ["metron", "Metron"],
    ["januslabs", "JanusLabs"],
    ["vawch", "Vawch"],
    ["solyn", "Solyn"],
    ["pluvio", "Pluvio"],
    ["terravein", "TERRAVEIN"],
    ["steady", "Steady"],
    ["anghkooey", "Anghkooey"],
    ["reflex", "Reflex"],
    ["fullroar", "FullRoar"],
    ["vindex", "Vindex"],
    ["sigillum", "Sigillum"],
  ];
  await expect(page.locator(".project-gallery-trigger")).toHaveCount(19);
  for (const [slug, title] of cardsWithVisuals) {
    const card = page.locator(`[data-project-slug="${slug}"]`);
    const trigger = card.getByRole("button", { name: `Open ${title} screenshot preview` });
    await expect(card.getByRole("img")).not.toHaveAttribute("src", /full-page/);
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { name: new RegExp(title, "i") })).toBeVisible();
    await expect(dialog.getByRole("region", { name: new RegExp(`${title} full page screenshot`, "i") })).toBeVisible();
    const close = dialog.getByRole("button", { name: new RegExp(`Close ${title}`, "i") });
    const closeBox = await close.boundingBox();
    expect(closeBox?.width).toBeGreaterThanOrEqual(44);
    expect(closeBox?.height).toBeGreaterThanOrEqual(44);
    if (slug === "fullroar") {
      await expect(dialog.getByRole("link", { name: /view live project/i })).toHaveCount(0);
      await expect(dialog.getByRole("img")).toHaveAttribute("src", /fullroar-home/);
    } else if (slug === "chog-royale") {
      await expect(dialog.getByRole("link", { name: /view live project/i })).toHaveAttribute("href", "https://chogroyale.vercel.app/");
      await expect(dialog.getByRole("img")).toHaveAttribute("src", /chog-royale-card/);
    } else {
      await expect(dialog.getByRole("img")).toHaveAttribute("src", /full-page/);
    }
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  }
  await expect(page.locator('[data-project-slug="arete"] .project-gallery-trigger')).toHaveCount(0);
});

test("preview scrolling stays inside the dialog and remains usable on mobile", async ({ page }) => {
  for (const width of [390, 360]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/work");
    await page.evaluate(() => window.scrollTo(0, 420));
    const trigger = page.locator('[data-project-slug="nostos"]').getByRole("button", { name: "Open Nostos screenshot preview" });
    await trigger.click();
    const dialog = page.getByRole("dialog");
    const before = await page.evaluate(() => window.scrollY);
    const scroller = dialog.getByRole("region", { name: "Nostos full page screenshot" });
    await scroller.evaluate((element) => { element.scrollTop = 400; });
    expect(await page.evaluate(() => window.scrollY)).toBe(before);
    expect(await scroller.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(dialog.getByRole("button", { name: /Close Nostos screenshot preview/ })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
  }
});

test("preview wheel input stays inside the capture and page scrolling resumes after close", async ({ page }) => {
  await page.goto("/work");
  await page.evaluate(() => window.scrollTo(0, 420));
  const trigger = page.locator('[data-project-slug="nostos"]').getByRole("button", { name: "Open Nostos screenshot preview" });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  const scroller = dialog.getByRole("region", { name: "Nostos full page screenshot" });
  const before = await page.evaluate(() => window.scrollY);
  const box = await scroller.boundingBox();
  expect(box).not.toBeNull();
  await page.mouse.move((box?.x ?? 0) + (box?.width ?? 0) / 2, (box?.y ?? 0) + (box?.height ?? 0) / 2);
  await page.mouse.wheel(0, 500);
  await expect.poll(() => scroller.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.scrollY)).toBe(before);

  await dialog.getByRole("button", { name: /Close Nostos screenshot preview/ }).click();
  await expect(dialog).toBeHidden();
  await page.mouse.move(700, 650);
  await page.mouse.wheel(0, 400);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before);
});

test("short previews contain wheel input at the dialog boundary", async ({ page }) => {
  await page.goto("/work");
  await page.locator('[data-project-slug="signalcity"]').getByRole("button", { name: "Open SignalCity screenshot preview" }).click();
  const dialog = page.getByRole("dialog");
  const scroller = dialog.getByRole("region", { name: "SignalCity full page screenshot" });
  const before = await page.evaluate(() => window.scrollY);
  const box = await scroller.boundingBox();
  expect(box).not.toBeNull();
  await page.mouse.move((box?.x ?? 0) + (box?.width ?? 0) / 2, (box?.y ?? 0) + (box?.height ?? 0) / 2);
  await page.mouse.wheel(0, 700);
  await expect.poll(() => scroller.evaluate((element) => element.scrollTop)).toBeGreaterThanOrEqual(0);
  expect(await page.evaluate(() => window.scrollY)).toBe(before);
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

test("mobile navigation is a full-screen sheet with contained scrolling", async ({ page }) => {
  for (const width of [900, 768, 390, 360]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.waitForTimeout(250);
    const before = await page.evaluate(() => ({
      y: window.scrollY,
      mainTop: document.querySelector("main")?.getBoundingClientRect().top,
    }));
    const trigger = page.getByRole("button", { name: "Open navigation" });
    const triggerBox = await trigger.boundingBox();
    expect(triggerBox).not.toBeNull();
    await page.mouse.click((triggerBox?.x ?? 0) + (triggerBox?.width ?? 0) / 2, (triggerBox?.y ?? 0) + (triggerBox?.height ?? 0) / 2);
    const sheet = page.locator(".mobile-nav-dialog");
    await expect(sheet).toBeVisible();
    await expect(page.getByRole("button", { name: "Close navigation" })).toBeFocused();
    await expect(sheet.getByRole("link", { name: "Start a conversation" })).toBeVisible();
    const metrics = await page.evaluate(() => ({
      sheet: document.querySelector(".mobile-nav-dialog")?.getBoundingClientRect().toJSON(),
      scrollWidth: document.documentElement.scrollWidth,
      y: window.scrollY,
      mainTop: document.querySelector("main")?.getBoundingClientRect().top,
    }));
    expect(metrics.sheet?.width).toBeGreaterThanOrEqual(width - 1);
    expect(metrics.sheet?.height).toBeGreaterThanOrEqual(843);
    expect(metrics.scrollWidth).toBeLessThanOrEqual(width);
    expect(metrics.y).toBe(before.y);
    expect(metrics.mainTop).toBe(before.mainTop);

    await page.mouse.move(width / 2, 420);
    await page.mouse.wheel(0, 500);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(before.y);

    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();
    await expect(page.getByRole("button", { name: "Open navigation" })).toBeFocused();
  }
});

test("desktop navigation remains above the project stack and mobile resize cleans up", async ({ page }) => {
  for (const width of [1440, 1024]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
    await expect(page.getByRole("banner").getByRole("link", { name: "Start a conversation" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Open navigation" })).toBeHidden();
    const layers = await page.evaluate(() => ({
      header: Number.parseInt(getComputedStyle(document.querySelector(".site-header")!).zIndex, 10),
      tabs: Number.parseInt(getComputedStyle(document.querySelector(".project-stack-tabs")!).zIndex, 10),
      preview: Number.parseInt(getComputedStyle(document.documentElement).getPropertyValue("--layer-preview-dialog"), 10),
    }));
    expect(layers.header).toBeGreaterThan(layers.tabs);
    expect(layers.preview).toBeGreaterThan(layers.header);
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open navigation" });
  const triggerBox = await trigger.boundingBox();
  expect(triggerBox).not.toBeNull();
  await page.mouse.click((triggerBox?.x ?? 0) + (triggerBox?.width ?? 0) / 2, (triggerBox?.y ?? 0) + (triggerBox?.height ?? 0) / 2);
  await page.setViewportSize({ width: 1024, height: 844 });
  await expect(page.locator(".mobile-nav-dialog")).toBeHidden();
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Home", exact: true })).toBeFocused();
});

test("mobile navigation preserves content and behavior with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const sheet = page.locator(".mobile-nav-dialog");
  await expect(sheet).toBeVisible();
  await expect(sheet.getByRole("link", { name: /01 Home/ })).toBeVisible();
  await expect(sheet.getByRole("link", { name: "Start a conversation" })).toBeVisible();
  await expect.poll(() => sheet.evaluate((element) => getComputedStyle(element).animationName)).toBe("none");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open navigation" })).toBeFocused();
});

test("mobile route selection closes the sheet and focuses the new main content", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: /02 Work/ }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.locator(".mobile-nav-dialog")).toBeHidden();
  await expect(page.locator("#main-content")).toBeFocused();
});

test.describe("touch scrolling over preview cards", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  const dragUp = async (context: BrowserContext, page: Page, x: number, y: number, steps = 10) => {
    const client = await context.newCDPSession(page);
    await client.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let step = 1; step <= steps; step += 1) {
      await client.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y - step * 28 }] });
      await page.waitForTimeout(20);
    }
    await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  };

  const trackScrollLocks = async (page: Page) => {
    await page.addInitScript(() => {
      const target = window as Window & { __scrollLocks?: boolean[] };
      target.__scrollLocks = [];
      window.addEventListener("endy:scroll-lock", (event) => {
        const detail = (event as CustomEvent<{ locked?: boolean }>).detail;
        target.__scrollLocks?.push(Boolean(detail?.locked));
      });
    });
  };

  test("a swipe that starts on a contribution preview scrolls instead of freezing", async ({ context, page }) => {
    await trackScrollLocks(page);
    await page.goto("/contributions");
    const frame = page.locator('[data-contribution-slug="league-of-sorcerers"] .project-gallery-frame');
    await frame.scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, -120));
    const box = await frame.boundingBox();
    const before = await page.evaluate(() => window.scrollY);

    await dragUp(context, page, Math.round((box?.x ?? 0) + (box?.width ?? 0) / 2), Math.round((box?.y ?? 0) + (box?.height ?? 0) / 2));

    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before);
    expect(await page.evaluate(() => (window as Window & { __scrollLocks?: boolean[] }).__scrollLocks)).toEqual([]);
  });

  test("a swipe that starts on a project preview scrolls instead of freezing", async ({ context, page }) => {
    await trackScrollLocks(page);
    await page.goto("/work");
    const frame = page.locator('[data-project-slug="nostos"] .project-gallery-frame');
    await frame.scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, -120));
    const box = await frame.boundingBox();
    const before = await page.evaluate(() => window.scrollY);

    await dragUp(context, page, Math.round((box?.x ?? 0) + (box?.width ?? 0) / 2), Math.round((box?.y ?? 0) + (box?.height ?? 0) / 2));

    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before);
    expect(await page.evaluate(() => (window as Window & { __scrollLocks?: boolean[] }).__scrollLocks)).toEqual([]);
  });

  test("tapping a preview locks the page only while the dialog is open", async ({ context, page }) => {
    await trackScrollLocks(page);
    await page.goto("/contributions");
    const card = page.locator('[data-contribution-slug="league-of-sorcerers"]');
    await card.scrollIntoViewIfNeeded();
    const triggerBox = await card.getByRole("button", { name: "Open League of Sorcerers preview" }).boundingBox();
    const before = await page.evaluate(() => window.scrollY);

    await page.touchscreen.tap((triggerBox?.x ?? 0) + (triggerBox?.width ?? 0) / 2, (triggerBox?.y ?? 0) + (triggerBox?.height ?? 0) / 2);
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    expect(await page.evaluate(() => (window as Window & { __scrollLocks?: boolean[] }).__scrollLocks)).toEqual([true]);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    expect(await page.evaluate(() => (window as Window & { __scrollLocks?: boolean[] }).__scrollLocks)).toEqual([true, false]);
    expect(await page.evaluate(() => window.scrollY)).toBe(before);

    const box = await card.locator(".project-gallery-frame").boundingBox();
    await dragUp(context, page, Math.round((box?.x ?? 0) + (box?.width ?? 0) / 2), Math.round((box?.y ?? 0) + (box?.height ?? 0) / 2));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before);
  });
});

test("contribution archive renders verified previews and the itch embed", async ({ page }) => {
  await page.goto("/contributions");
  await expect(page.getByRole("heading", { name: "Useful work upstream." })).toBeVisible();
  await expect(page.locator(".contribution-card")).toHaveCount(17);
  await expect(page.locator(".contribution-card .project-gallery-trigger")).toHaveCount(17);
  await expect(page.getByText("17 contributions listed")).toBeVisible();

  const itchCard = page.locator('[data-contribution-slug="league-of-sorcerers"]');
  const itchLink = itchCard.getByRole("link", { name: /Play on itch.io/i });
  await expect(itchLink).toHaveAttribute("href", "https://geniusendy.itch.io/league-of-sorcerers");
  await expect(itchLink).toHaveAttribute("target", "_blank");
  await expect(itchLink).toHaveAttribute("rel", "noopener noreferrer");

  await itchCard.getByRole("button", { name: "Open League of Sorcerers preview" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText("EMBEDDED PREVIEW")).toBeVisible();
  await expect(dialog.locator("iframe")).toHaveAttribute("src", "https://itch.io/embed/5377113");
  await expect(dialog.getByRole("link", { name: /Play on itch.io/i })).toHaveAttribute("href", "https://geniusendy.itch.io/league-of-sorcerers");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(itchCard.getByRole("button", { name: "Open League of Sorcerers preview" })).toBeFocused();
});

test("contribution categories filter the archive and keep counts", async ({ page }) => {
  await page.goto("/contributions");
  await expect(page.locator(".contribution-filter")).toHaveCount(7);
  await expect(page.getByRole("button", { name: "All 17" })).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "Open source 1" }).click();
  await expect(page.getByRole("button", { name: "Open source 1" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".contribution-card")).toHaveCount(1);
  await expect(page.locator('[data-contribution-slug="telepi-v050-model-discovery"]')).toBeVisible();
  await expect(page.locator(".contribution-card .project-state")).toHaveText("OPEN SOURCE · 2026");

  await page.getByRole("button", { name: "Games 3" }).click();
  await expect(page.locator(".contribution-card")).toHaveCount(3);
  await expect(page.getByRole("button", { name: "Open source 1" })).toHaveAttribute("aria-pressed", "false");

  await page.getByRole("button", { name: "AI generations 4" }).click();
  await expect(page.locator(".contribution-card")).toHaveCount(4);
  await expect(page.locator(".contribution-card .project-state").first()).toHaveText("AI GENERATION · 2026");

  await page.getByRole("button", { name: "Tutorials 4" }).click();
  await expect(page.locator(".contribution-card")).toHaveCount(4);

  await page.getByRole("button", { name: "Reviews 4" }).click();
  await expect(page.locator(".contribution-card")).toHaveCount(4);
  await expect(page.locator('[data-contribution-slug="beancat-ai-review"]')).toBeVisible();
  await expect(page.locator(".contribution-card .project-state").last()).toHaveText("REVIEW · 2026");

  await page.getByRole("button", { name: "All 17" }).click();
  await expect(page.locator(".contribution-card")).toHaveCount(17);
});

test("contribution previews stay readable on mobile and at 200 percent zoom", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/contributions");
  await expect(page.locator(".contribution-card")).toHaveCount(17);
  expect(await page.locator(".contribution-grid").evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length)).toBe(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  const preview = page.locator('[data-contribution-slug="openbot-setup-guide"]');
  await preview.getByRole("button", { name: "Open OpenBot setup guide preview" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByText("POST MEDIA", { exact: true })).toBeVisible();
  await expect(dialog.getByRole("region", { name: "OpenBot setup guide preview" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  await page.evaluate(() => { document.documentElement.style.zoom = "2"; });
  await expect(page.locator(".contribution-card").first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390 * 2);
});
