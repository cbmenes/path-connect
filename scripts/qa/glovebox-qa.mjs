#!/usr/bin/env node
// End-to-end QA for the Glovebox: the hub-bar entry and its unread dot, both tabs, equipping a
// board finish, the finishes on live Campaign and Power Surge boards across all four trades,
// the unlock toast after restoring Building 1, and the `?glovebox=demo` preview.
//   node scripts/qa/glovebox-qa.mjs [--url http://127.0.0.1:8080] [--out screenshots/glovebox] [--only name,name]
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const url = arg("--url", "http://127.0.0.1:8080");
const out = arg("--out", "screenshots/glovebox");
const only = arg("--only", "")?.split(",").filter(Boolean) ?? [];
mkdirSync(out, { recursive: true });

const taps = JSON.parse(
  execFileSync(
    process.execPath,
    [
      "--experimental-strip-types",
      "--no-warnings",
      "--input-type=module",
      "-e",
      `import { LEVELS } from "./src/lib/path-connect/levels.ts";
       import { turnsToSolve } from "./src/lib/path-connect/hint.ts";
       const t = {};
       for (const id of [8]) t[id] = LEVELS[id - 1].tiles.map((x) => (x.fixed ? 0 : turnsToSolve(x.kind, x.initial, x.solution)));
       console.log(JSON.stringify(t));`,
    ],
    { encoding: "utf8", maxBuffer: 1 << 26 },
  ),
);

const failures = [];
const check = (ok, message) => {
  if (!ok) failures.push(message);
  console.log(`${ok ? "ok  " : "FAIL"} ${message}`);
};

const ALL_FINISHES = ["classic", "brass", "blueprint", "neon", "midnight"].map((id) => `finish:${id}`);
const RICH = {
  progress: { level: 86, unlocked: 86 },
  streak: { current: 3, bestStreak: 11, lastStreakLevelId: 85, countedLevelIds: [], hintBank: 3 },
  surge: { bestScore: 6120, bestBoards: 14, totalRuns: 6, runsSinceBreak: 0, goal: { date: "", best: 0, done: false } },
  rally: {
    weekendKey: null,
    miles: 0,
    claimedTiers: [],
    stamps: [
      { weekendKey: "2026-11-27", title: "Mojave Run", earnedAt: "2026-11-29T19:20:00.000Z", miles: 150 },
      { weekendKey: "2026-12-11", title: "Neon Mile", earnedAt: "2026-12-13T21:05:00.000Z", miles: 172 },
    ],
    lastCampaignLevelId: null,
    countedCampaignLevelIds: [],
    dailyAwardedKeys: [],
  },
  daily: { bestSeconds: 64, bestTurns: 30, days: { "2026-12-20": { seconds: 64, turns: 30 } }, streak: 1, longest: 1 },
};

const browser = await chromium.launch();

async function open({ seed = {}, viewport = { width: 390, height: 844 }, query = "", mobile = true } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: mobile, hasTouch: mobile });
  await context.addInitScript((s) => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    localStorage.clear();
    localStorage.setItem("path-connect-progress", JSON.stringify(s.progress ?? { level: 1, unlocked: 1 }));
    localStorage.setItem("path-connect-onboarded", "1");
    localStorage.setItem("path-connect-source-tip", "1");
    localStorage.setItem("path-connect-daily-basis", "local");
    if (s.streak) localStorage.setItem("path-connect-campaign-streak", JSON.stringify(s.streak));
    if (s.surge) localStorage.setItem("path-connect-surge-stats", JSON.stringify(s.surge));
    if (s.surge) localStorage.setItem("path-connect-surge-nudge", JSON.stringify({ opened: true, nudgeSeen: true }));
    if (s.rally) localStorage.setItem("path-connect-weekend-rally", JSON.stringify(s.rally));
    if (s.daily) localStorage.setItem("path-connect-daily-stats", JSON.stringify(s.daily));
    if (s.glovebox) localStorage.setItem("path-connect-glovebox", JSON.stringify(s.glovebox));
  }, seed);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(`${url}/${query}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  return { context, page, errors };
}

const shot = (page, name, opts = {}) => page.screenshot({ path: join(out, `${name}.png`), ...opts });

async function toPuzzle(page) {
  if (await page.locator(".pc-shell").isVisible().catch(() => false)) return;
  await page.locator(".pc-town-cta .pc-cta, .pc-town-panel .pc-cta").first().click();
  await page.waitForSelector(".pc-shell .pc-board");
  await page.waitForTimeout(700);
}

/** Lets the whole open sheet print on one tall page, for review. */
async function unrollSheet(page) {
  await page.addStyleTag({
    content: `.pc-town-scrim{position:absolute!important;align-items:flex-start!important;min-height:100%}
      .pc-town-sheet{max-height:none!important;overflow:visible!important;animation:none!important}
      .pc-glovebox-head{position:relative!important}`,
  });
}

const run = (name) => only.length === 0 || only.includes(name);

// 1. The hub bar fits on phones, and the dot shows for unseen unlocks.
if (run("hub")) {
  for (const width of [360, 375, 390]) {
    const { context, page, errors } = await open({ seed: { progress: { level: 9, unlocked: 9 } }, viewport: { width, height: 800 } });
    await page.waitForSelector(".pc-town-bar");
    const fit = await page.evaluate(() => {
      const bar = document.querySelector(".pc-town-bar").getBoundingClientRect();
      const items = [...document.querySelectorAll(".pc-town-bar button")].filter((b) => b.offsetParent !== null);
      const boxes = items.map((b) => ({ label: b.getAttribute("aria-label") ?? b.textContent, r: b.getBoundingClientRect() }));
      const tops = new Set(boxes.map((b) => Math.round((b.r.top + b.r.bottom) / 2)));
      return {
        overflow: document.documentElement.scrollWidth > innerWidth,
        inside: boxes.every((b) => b.r.left >= bar.left && b.r.right <= bar.right + 0.5),
        oneRow: tops.size === 1,
        labels: boxes.map((b) => b.label),
        routeText: document.querySelector(".pc-town-bar .pc-app-back")?.getAttribute("aria-label") === "Back to Route 66",
        dot: Boolean(document.querySelector(".pc-glovebox-btn .pc-glovebox-dot")),
      };
    });
    check(!fit.overflow && fit.inside && fit.oneRow, `${width}px hub bar fits on one row: ${fit.labels.join(" · ")}`);
    check(fit.routeText, `${width}px hub bar keeps Back to Route 66`);
    check(fit.dot, `${width}px Glovebox dot lights after Building 1 is restored`);
    await shot(page, `hub-${width}`, { clip: { x: 0, y: 0, width, height: 140 } });
    check(errors.length === 0, `${width}px hub has no console errors ${errors.join(" | ")}`);
    await context.close();
  }
}

// 2. Both tabs, desktop and phone, with a well-travelled save. The dot clears on open.
if (run("sheet")) {
  for (const [label, viewport, mobile] of [
    ["mobile", { width: 390, height: 844 }, true],
    ["desktop", { width: 1280, height: 860 }, false],
  ]) {
    const { context, page, errors } = await open({ seed: RICH, viewport, mobile });
    await page.waitForSelector(".pc-glovebox-btn");
    check(await page.locator(".pc-glovebox-dot").isVisible(), `${label}: dot visible before opening`);
    await page.locator(".pc-glovebox-btn").click();
    await page.waitForSelector(".pc-glovebox-sheet");
    await page.waitForTimeout(350);
    check(!(await page.locator(".pc-glovebox-dot").count()), `${label}: dot cleared once opened`);
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("path-connect-glovebox") ?? "{}"));
    check(saved.seen?.length === saved.unlocked?.length, `${label}: seen list saved to localStorage`);
    const summary = await page.locator(".pc-glovebox-summary").innerText();
    check(/3/.test(summary) && /11/.test(summary) && /6,120/.test(summary) && /High Voltage/.test(summary), `${label}: summary strip reads hints 3, streak 11, Surge 6,120 High Voltage`);
    check((await page.locator(".pc-stamp:not([data-locked])").count()) === 2, `${label}: two Rally stamps shown`);
    check((await page.locator(".pc-keepsake:not([data-locked])").count()) === 5, `${label}: five keepsakes unlocked at 85 levels`);
    await shot(page, `glovebox-keepsakes-${label}`);
    await page.evaluate(() => {
      const sheet = document.querySelector(".pc-glovebox-sheet");
      const head = sheet.querySelector(".pc-glovebox-head").getBoundingClientRect().height;
      const stamps = sheet.querySelector(".pc-stamps").closest("section");
      sheet.scrollTop += stamps.getBoundingClientRect().top - sheet.getBoundingClientRect().top - head - 8;
    });
    await page.waitForTimeout(200);
    await shot(page, `glovebox-stamps-badges-${label}`);
    await unrollSheet(page);
    await shot(page, `glovebox-keepsakes-${label}-full`, { fullPage: true });
    await page.reload({ waitUntil: "networkidle" });
    await page.locator(".pc-glovebox-btn").click();
    await page.waitForSelector(".pc-glovebox-sheet");
    await page.getByRole("tab", { name: "Board Finishes" }).click();
    await page.waitForTimeout(300);
    await shot(page, `glovebox-finishes-${label}`);
    await page.getByRole("button", { name: "Equip 1950s Neon" }).click();
    const finish = await page.evaluate(() => ({
      attr: document.querySelector(".path-connect").getAttribute("data-finish"),
      saved: JSON.parse(localStorage.getItem("path-connect-glovebox")).finish,
    }));
    check(finish.attr === "neon" && finish.saved === "neon", `${label}: equipping 1950s Neon applies and saves`);
    check(await page.getByRole("button", { name: "1950s Neon, equipped" }).isDisabled(), `${label}: Neon shows Equipped`);
    await unrollSheet(page);
    await shot(page, `glovebox-finishes-${label}-full`, { fullPage: true });
    check(errors.length === 0, `${label}: sheet has no console errors ${errors.join(" | ")}`);
    await context.close();
  }
}

// 3. Every finish on live boards in all four trades, phone size.
const BOARDS = [
  { level: 9, theme: "lights", size: "6x6" },
  { level: 11, theme: "plumbing", size: "6x6" },
  { level: 37, theme: "alarm", size: "7x7" },
  { level: 31, theme: "fire", size: "7x7" },
];
if (run("boards")) {
  for (const finish of ["classic", "brass", "blueprint", "neon", "midnight"]) {
    for (const board of BOARDS) {
      const { context, page, errors } = await open({
        seed: {
          progress: { level: board.level, unlocked: board.level },
          glovebox: { unlocked: ALL_FINISHES, seen: ALL_FINISHES, finish },
        },
      });
      await toPuzzle(page);
      const state = await page.evaluate(() => ({
        finish: document.querySelector(".path-connect").getAttribute("data-finish"),
        theme: document.querySelector(".path-connect").getAttribute("data-theme"),
      }));
      check(state.theme === board.theme, `level ${board.level} is the ${board.theme} trade`);
      check((state.finish ?? "classic") === finish, `${finish} applied on ${board.theme} ${board.size}`);
      const wrap = await page.locator(".pc-board-wrap").boundingBox();
      await shot(page, `board-${finish}-${board.theme}`, {
        clip: { x: 0, y: Math.max(0, wrap.y - 24), width: 390, height: Math.min(844 - Math.max(0, wrap.y - 24), wrap.height + 48) },
      });
      check(errors.length === 0, `${finish} ${board.theme} has no console errors ${errors.join(" | ")}`);
      await context.close();
    }
  }
}

// 4. Power Surge wears the finish too.
if (run("surge")) {
  for (const finish of ["brass", "neon", "midnight"]) {
    const { context, page, errors } = await open({
      seed: { ...RICH, glovebox: { unlocked: ALL_FINISHES, seen: ALL_FINISHES, finish } },
    });
    await page.locator(".pc-hub-pill-surge").click();
    await page.waitForSelector(".pc-surge");
    const start = page.getByRole("button", { name: /start|play/i }).first();
    await start.click();
    await page.waitForSelector(".pc-surge-tray .pc-tile");
    await page.waitForTimeout(600);
    const attr = await page.locator(".pc-surge").getAttribute("data-finish");
    check(attr === finish, `Surge board wears ${finish}`);
    const tray = await page.locator(".pc-surge-stage").boundingBox();
    await shot(page, `surge-${finish}`, { clip: { x: 0, y: Math.max(0, tray.y - 30), width: 390, height: Math.min(844 - Math.max(0, tray.y - 30), tray.height + 60) } });
    check(errors.length === 0, `Surge ${finish} has no console errors ${errors.join(" | ")}`);
    await context.close();
  }
}

// 5. Restoring Building 1 (level 8) unlocks Brass & Copper and the first keepsake, with a toast.
if (run("toast")) {
  const { context, page, errors } = await open({ seed: { progress: { level: 8, unlocked: 8 } } });
  await toPuzzle(page);
  for (const [i, n] of taps[8].entries()) {
    for (let k = 0; k < n; k++) await page.locator(`.pc-tile[data-index="${i}"]`).click({ force: true });
  }
  await page.waitForFunction(() => document.querySelector(".pc-shell")?.getAttribute("data-phase") === "won");
  for (let step = 0; step < 12; step++) {
    if (await page.locator(".pc-glovebox-toast").isVisible().catch(() => false)) break;
    const next = page.locator(".pc-moment button").filter({ hasText: /continue|keep|back|town|map|next/i }).first();
    if (await next.isVisible().catch(() => false)) await next.click().catch(() => {});
    await page.waitForTimeout(700);
  }
  const toast = page.locator(".pc-glovebox-toast");
  check(await toast.isVisible(), "toast appears after Building 1 is restored");
  const text = (await toast.innerText().catch(() => "")).replace(/\s+/g, " ");
  check(/New Board Finish Unlocked/i.test(text) && /Brass & Copper/.test(text) && /Matchbook/.test(text), `toast names Brass & Copper and the keepsake: ${text}`);
  await shot(page, "toast-brass");
  await toast.getByRole("button", { name: "Equip Now" }).click();
  await page.waitForTimeout(200);
  const attr = await page.locator(".path-connect").first().getAttribute("data-finish");
  check(attr === "brass", "Equip Now equips Brass & Copper in one tap");
  await shot(page, "toast-brass-equipped");
  check(await page.locator(".pc-glovebox-dot").isVisible().catch(() => false) || !(await page.locator(".pc-town-bar").count()), "dot stays lit for the unseen keepsake");
  check(errors.length === 0, `toast flow has no console errors ${errors.join(" | ")}`);
  await context.close();
}

// 6. ?glovebox=demo previews everything without touching saved progress.
if (run("demo")) {
  const { context, page, errors } = await open({ seed: { progress: { level: 2, unlocked: 2 } }, query: "?glovebox=demo" });
  await page.waitForSelector(".pc-glovebox-btn");
  await page.locator(".pc-glovebox-btn").click();
  await page.getByRole("tab", { name: "Board Finishes" }).click();
  check(await page.locator(".pc-glovebox-demo").isVisible(), "demo banner shows");
  check((await page.locator(".pc-finish[data-locked]").count()) === 0, "demo unlocks all five finishes");
  await page.getByRole("button", { name: "Equip Midnight Highway" }).click();
  check((await page.locator(".path-connect").first().getAttribute("data-finish")) === "midnight", "demo equips Midnight Highway live");
  const saved = await page.evaluate(() => localStorage.getItem("path-connect-glovebox"));
  check(saved === null || JSON.parse(saved).finish === "classic", `demo leaves the saved Glovebox alone (${saved})`);
  await shot(page, "demo-finishes");
  check(errors.length === 0, `demo has no console errors ${errors.join(" | ")}`);
  await context.close();
}

await browser.close();

// A contact sheet of every finish across the four trades, for review.
if (run("boards")) {
  const finishes = ["classic", "brass", "blueprint", "neon", "midnight"];
  const titles = { classic: "Classic (Default)", brass: "Brass & Copper", blueprint: "Architect Blueprint", neon: "1950s Neon", midnight: "Midnight Highway" };
  const html = `<!doctype html><html><body style="margin:0;background:#f6efe4;font:700 15px system-ui;color:#5c3a24">
    <table style="border-collapse:collapse"><tr><td></td>${BOARDS.map((b) => `<td style="padding:8px;text-align:center">${b.theme} ${b.size}</td>`).join("")}</tr>
    ${finishes
      .map(
        (f) =>
          `<tr><td style="padding:8px;writing-mode:vertical-rl;transform:rotate(180deg)">${titles[f]}</td>${BOARDS.map(
            (b) => `<td style="padding:4px"><img src="file://${resolve(out, `board-${f}-${b.theme}.png`)}" style="width:300px;display:block"></td>`,
          ).join("")}</tr>`,
      )
      .join("")}</table></body></html>`;
  const file = resolve(out, "finishes-contact.html");
  writeFileSync(file, html);
  const b2 = await chromium.launch();
  const p = await b2.newPage({ viewport: { width: 1280, height: 800 } });
  await p.goto(`file://${file}`);
  await p.waitForTimeout(500);
  await p.screenshot({ path: join(out, "finishes-contact.png"), fullPage: true });
  await b2.close();
}

console.log(failures.length ? `\n${failures.length} failure(s)` : "\nall checks passed");
process.exit(failures.length ? 1 : 0);
