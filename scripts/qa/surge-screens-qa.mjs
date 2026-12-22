#!/usr/bin/env node
// Power Surge intro, Overtime, and summary screens on iPhone SE, iPhone 14, and desktop.
// Solves real boards through the dev server's generator, then fast-forwards the clock.
//   node scripts/qa/surge-screens-qa.mjs [--url http://127.0.0.1:8080] [--out dir]
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const url = arg("--url", "http://127.0.0.1:8080");
const out = arg("--out", "screenshots/surge-screens");
mkdirSync(out, { recursive: true });

const VIEWPORTS = [
  { name: "se", width: 375, height: 667, mobile: true },
  { name: "phone", width: 390, height: 844, mobile: true },
  { name: "desktop", width: 1280, height: 800, mobile: false },
];

const RETURNING = { bestScore: 3854, bestBoards: 11, totalRuns: 6, runsSinceBreak: 0, goal: { date: "", best: 0, done: false } };

const failures = [];
const report = [];
const check = (ok, message) => {
  if (!ok) failures.push(message);
  console.log(`${ok ? "ok  " : "FAIL"} ${message}`);
};

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH ?? "/opt/google/chrome/chrome",
  args: ["--no-sandbox"],
});

async function open(viewport, stats) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    isMobile: viewport.mobile,
    hasTouch: viewport.mobile,
  });
  await context.addInitScript((s) => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    localStorage.clear();
    localStorage.setItem("path-connect-progress", JSON.stringify({ level: 9, unlocked: 9 }));
    localStorage.setItem("path-connect-onboarded", "1");
    localStorage.setItem("path-connect-source-tip", "1");
    localStorage.setItem("path-connect-daily-basis", "local");
    localStorage.setItem("path-connect-town", JSON.stringify({ introSeen: true, arrivalsSeen: [1], routeCompleteSeen: false }));
    localStorage.setItem("path-connect-surge-nudge", JSON.stringify({ opened: true, nudgeSeen: true }));
    if (s) localStorage.setItem("path-connect-surge-stats", JSON.stringify(s));
  }, stats ?? null);
  const page = await context.newPage();
  await page.clock.install();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(`${url}/`, { waitUntil: "networkidle" });
  await page.locator(".pc-hub-pill-surge").click();
  await page.locator(".pc-surge[data-phase='intro'] .pc-surge-start").waitFor();
  await page.waitForTimeout(500);
  return { context, page, errors };
}

async function measure(page) {
  return page.evaluate(() => {
    const card = document.querySelector(".pc-surge-scrim .pc-surge-card");
    const start = card?.querySelector(".pc-surge-start");
    const box = card?.getBoundingClientRect();
    const cta = start?.getBoundingClientRect();
    const bar = [...document.querySelectorAll(".pc-app-bar button")].filter((b) => b.offsetParent);
    const bar44 = bar.every((b) => {
      const r = b.getBoundingClientRect();
      return r.width >= 44 && r.height >= 44;
    });
    const links = [...(card?.querySelectorAll("button") ?? [])].map((b) => {
      const r = b.getBoundingClientRect();
      return { text: b.textContent?.trim(), h: Math.round(r.height) };
    });
    return {
      cardH: Math.round(box?.height ?? 0),
      ctaBottom: Math.round(cta?.bottom ?? 0),
      vh: window.innerHeight,
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      bar44,
      links,
      text: card?.textContent.replace(/\s+/g, " ").trim() ?? "",
    };
  });
}

/** Rotates every route tile of the current board to its solved facing. */
async function solveBoard(page) {
  return page.evaluate(async () => {
    const root = document.querySelector(".pc-surge");
    const seed = Number(root.dataset.qaSeed);
    const n = Number(root.dataset.qaBoard);
    const gen = await import("/src/lib/path-connect/surge-generator.ts");
    const levels = await import("/src/lib/path-connect/levels.ts");
    const logic = await import("/src/lib/path-connect/logic.ts");
    const board = gen.generateSurgeBoard(seed, n);
    const spins = board.tiles.map((t) => t.initial);
    for (let i = 0; i < board.tiles.length; i++) {
      const tile = board.tiles[i];
      const turns = (((tile.solution - tile.initial) % 4) + 4) % 4;
      for (let k = 0; k < turns; k++) {
        document.querySelector(`.pc-surge-tray .pc-tile[data-index="${i}"]`).click();
        spins[i]++;
        if (logic.reachTargets(levels.boardCells(board, spins), board.cols).complete) return n;
      }
    }
    return n;
  });
}

async function clearBoards(page, count) {
  for (let i = 0; i < count; i++) {
    const n = await solveBoard(page);
    await page.waitForFunction((prev) => Number(document.querySelector(".pc-surge")?.dataset.qaBoard) > prev, n);
    await page.waitForTimeout(120);
  }
}

for (const vp of VIEWPORTS) {
  // Fresh player intro.
  {
    const { context, page, errors } = await open(vp, null);
    const m = await measure(page);
    report.push({ vp: vp.name, screen: "intro-fresh", ...m });
    check(m.ctaBottom <= m.vh && m.ctaBottom > 0, `${vp.name} intro fresh: Start Surge on screen (${m.ctaBottom}/${m.vh})`);
    check(!m.overflowX && m.bar44, `${vp.name} intro fresh: no overflow, 44px bar targets`);
    await page.screenshot({ path: join(out, `${vp.name}-intro-fresh.png`) });
    check(errors.length === 0, `${vp.name} intro fresh: no console errors ${errors.join(" | ")}`);
    await context.close();
  }
  // Returning player intro, then a real run to Overtime and the summary.
  {
    const { context, page, errors } = await open(vp, RETURNING);
    const m = await measure(page);
    report.push({ vp: vp.name, screen: "intro-returning", ...m });
    check(/3,854/.test(m.text) && /Hotwire/.test(m.text), `${vp.name} intro returning: 3,854 Hotwire shown`);
    check(m.ctaBottom <= m.vh && m.ctaBottom > 0, `${vp.name} intro returning: Start Surge on screen (${m.ctaBottom}/${m.vh})`);
    await page.screenshot({ path: join(out, `${vp.name}-intro-returning.png`) });

    await page.locator(".pc-surge-start").click();
    await page.locator(".pc-surge[data-phase='play'] .pc-surge-tray .pc-tile").first().waitFor();
    await clearBoards(page, 6);
    for (let i = 0; i < 20 && (await page.locator(".pc-surge[data-phase='play']").count()); i++) {
      await page.clock.runFor(5_000);
    }
    await page.locator(".pc-surge[data-phase='overtime']").waitFor({ timeout: 5000 });
    await page.waitForTimeout(400);
    const ot = await measure(page);
    report.push({ vp: vp.name, screen: "overtime", ...ot });
    check(/Watch ad for \+20s/.test(ot.text) && /End run/.test(ot.text) && /Remove Ads/.test(ot.text), `${vp.name} overtime: ad, end, and Remove Ads offers`);
    await page.screenshot({ path: join(out, `${vp.name}-overtime.png`) });

    await page.locator(".pc-surge-overtime .pc-surge-end").click();
    await page.locator(".pc-surge[data-phase='summary']").waitFor();
    await page.clock.runFor(1500);
    await page.waitForTimeout(400);
    const sum = await measure(page);
    report.push({ vp: vp.name, screen: "summary", ...sum });
    check(/Play Again/.test(sum.text) && /Back to Town/.test(sum.text), `${vp.name} summary: Play Again and Back to Town`);
    check(!sum.overflowX, `${vp.name} summary: no horizontal overflow`);
    await page.screenshot({ path: join(out, `${vp.name}-summary.png`) });
    const scroller = page.locator(".pc-surge-scrim");
    await scroller.evaluate((el) => el.scrollTo(0, el.scrollHeight));
    await page.waitForTimeout(200);
    await page.screenshot({ path: join(out, `${vp.name}-summary-bottom.png`) });
    check(errors.length === 0, `${vp.name} run: no console errors ${errors.join(" | ")}`);
    await context.close();
  }
}

await browser.close();
writeFileSync(join(out, "report.json"), JSON.stringify({ failures, report }, null, 2));
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("Surge screen checks passed.");
