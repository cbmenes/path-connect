#!/usr/bin/env node
// Review shots for the Board Finishes: every finish on partly solved Campaign boards (so powered
// and resting wells sit side by side), a Daily board, a Power Surge board with and without the
// Boss tray, close-ups of the bezel hardware, and the Glovebox Finishes tab in ?glovebox=demo.
//   node scripts/qa/finish-showcase.mjs [--url http://127.0.0.1:8080] [--out screenshots/finishes] [--only boards,daily,surge,sheet]
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const url = arg("--url", "http://127.0.0.1:8080");
const out = arg("--out", "screenshots/finishes");
const only = arg("--only", "")?.split(",").filter(Boolean) ?? [];
const run = (name) => only.length === 0 || only.includes(name);
mkdirSync(out, { recursive: true });

const FINISHES = ["classic", "brass", "blueprint", "neon", "midnight"];
const ALL = FINISHES.map((id) => `finish:${id}`);
const LEVELS = [3, 9, 31, 149];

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
       for (const id of ${JSON.stringify(LEVELS)}) t[id] = LEVELS[id - 1].tiles.map((x) => (x.fixed ? 0 : turnsToSolve(x.kind, x.initial, x.solution)));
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

const browser = await chromium.launch();

async function open({ level = 9, finish = "classic", viewport = { width: 390, height: 844 }, mobile = true, query = "", rich = false } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 3, isMobile: mobile, hasTouch: mobile });
  await context.addInitScript(
    (s) => {
      if (sessionStorage.getItem("seeded")) return;
      sessionStorage.setItem("seeded", "1");
      localStorage.clear();
      localStorage.setItem("path-connect-progress", JSON.stringify({ level: s.level, unlocked: s.level }));
      localStorage.setItem("path-connect-onboarded", "1");
      localStorage.setItem("path-connect-source-tip", "1");
      localStorage.setItem("path-connect-daily-basis", "local");
      localStorage.setItem("path-connect-surge-nudge", JSON.stringify({ opened: true, nudgeSeen: true }));
      if (s.rich) {
        localStorage.setItem(
          "path-connect-surge-stats",
          JSON.stringify({ bestScore: 3200, bestBoards: 9, totalRuns: 3, runsSinceBreak: 0, goal: { date: "", best: 0, done: false } }),
        );
      }
      if (s.finish) localStorage.setItem("path-connect-glovebox", JSON.stringify({ unlocked: s.all, seen: s.all, finish: s.finish }));
    },
    { level, finish: query ? null : finish, all: ALL, rich },
  );
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(`${url}/${query}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  return { context, page, errors };
}

async function toPuzzle(page) {
  await page.locator(".pc-town-cta .pc-cta, .pc-town-panel .pc-cta").first().click();
  await page.waitForSelector(".pc-shell .pc-board");
  await page.waitForTimeout(700);
}

async function boardShot(page, selector, name, pad = 18) {
  const box = await page.locator(selector).boundingBox();
  await page.screenshot({
    path: join(out, `${name}.png`),
    clip: { x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: box.width + pad * 2, height: box.height + pad * 2 },
  });
  return box;
}

// 1. Campaign boards, partly solved: every tile turned home except the last one or two that need turns.
if (run("boards")) {
  for (const finish of FINISHES) {
    for (const level of LEVELS) {
      const { context, page, errors } = await open({ level, finish });
      await toPuzzle(page);
      const need = taps[level].map((n, i) => [i, n]).filter(([, n]) => n > 0);
      const keep = new Set(need.slice(level < 9 ? -1 : -2).map(([i]) => i));
      for (const [i, n] of need) {
        if (keep.has(i)) continue;
        for (let k = 0; k < n; k++) await page.locator(`.pc-tile[data-index="${i}"]`).click({ force: true });
      }
      await page.waitForTimeout(900);
      const state = await page.evaluate(() => ({
        finish: document.querySelector(".path-connect").getAttribute("data-finish") ?? "classic",
        charged: document.querySelectorAll('.pc-tile[data-charged="true"]').length,
        trim: Boolean(document.querySelector(".pc-tray .pcf-trim")),
        phase: document.querySelector(".pc-shell")?.getAttribute("data-phase"),
        overflow: document.documentElement.scrollWidth > innerWidth,
      }));
      check(state.finish === finish, `L${level} wears ${finish}`);
      check(state.charged > 0, `L${level} ${finish}: ${state.charged} powered tiles on screen (phase ${state.phase})`);
      check(state.trim === (finish !== "classic"), `L${level} ${finish}: bezel hardware ${state.trim ? "on" : "off"}`);
      check(!state.overflow, `L${level} ${finish}: no horizontal overflow`);
      const tray = await boardShot(page, ".pc-tray", `board-${finish}-L${level}`);
      if (level === 9) {
        await page.screenshot({ path: join(out, `zoom-${finish}-corner.png`), clip: { x: tray.x - 6, y: tray.y - 6, width: 130, height: 110 } });
        await page.screenshot({
          path: join(out, `zoom-${finish}-bottom.png`),
          clip: { x: tray.x + tray.width / 2 - 120, y: tray.y + tray.height - 70, width: 240, height: 80 },
        });
      }
      check(errors.length === 0, `L${level} ${finish}: no console errors ${errors.join(" | ")}`);
      await context.close();
    }
  }
}

// 2. Daily wears the finish too.
if (run("daily")) {
  for (const finish of FINISHES.slice(1)) {
    const { context, page, errors } = await open({ level: 12, finish });
    await page.getByRole("button", { name: /^Daily puzzle/ }).first().click();
    await page.waitForSelector(".pc-shell .pc-board");
    await page.waitForTimeout(800);
    const label = await page.locator(".pc-board").getAttribute("aria-label");
    check(label === "Daily board", `Daily opened for ${finish} (${label})`);
    check(Boolean(await page.locator(".pc-tray .pcf-trim").count()), `Daily ${finish}: bezel hardware on`);
    await boardShot(page, ".pc-tray", `daily-${finish}`);
    check(errors.length === 0, `Daily ${finish}: no console errors ${errors.join(" | ")}`);
    await context.close();
  }
}

// 3. Power Surge: the finish on a normal board, then on the gold Boss tray, which must stay gold.
if (run("surge")) {
  for (const finish of FINISHES.slice(1)) {
    const { context, page, errors } = await open({ level: 40, finish, rich: true });
    await page.locator(".pc-town-tools .pc-surge-pill").click();
    await page.waitForSelector(".pc-surge");
    await page.getByRole("button", { name: /start|play/i }).first().click();
    await page.waitForSelector(".pc-surge-tray .pc-tile");
    await page.waitForTimeout(700);
    check((await page.locator(".pc-surge").getAttribute("data-finish")) === finish, `Surge wears ${finish}`);
    await boardShot(page, ".pc-surge-tray", `surge-${finish}`, 24);
    await page.evaluate(() => {
      const stage = document.querySelector(".pc-surge-stage");
      stage.setAttribute("data-boss", "true");
      const tile = [...document.querySelectorAll(".pc-surge-tray .pc-tile:not([data-role])")][4];
      tile?.setAttribute("data-golden", "on");
    });
    await page.waitForTimeout(300);
    const boss = await page.evaluate(() => ({
      bg: getComputedStyle(document.querySelector(".pc-surge-tray")).backgroundImage,
      trim: (() => {
        const trim = document.querySelector(".pc-surge-tray .pcf-trim");
        return trim ? getComputedStyle(trim).display : "missing";
      })(),
    }));
    check(/255, 241, 184|fff1b8/i.test(boss.bg) && boss.trim === "none", `Surge ${finish}: Boss tray stays gold and the finish hardware steps aside`);
    await boardShot(page, ".pc-surge-tray", `surge-${finish}-boss-sim`, 24);
    check(errors.length === 0, `Surge ${finish}: no console errors ${errors.join(" | ")}`);
    await context.close();
  }
}

// 4. The Glovebox Finishes tab in ?glovebox=demo, desktop and phone.
if (run("sheet")) {
  for (const [label, viewport, mobile] of [
    ["mobile", { width: 390, height: 844 }, true],
    ["desktop", { width: 1280, height: 900 }, false],
  ]) {
    const { context, page, errors } = await open({ level: 2, viewport, mobile, query: "?glovebox=demo" });
    await page.locator(".pc-glovebox-btn").click();
    await page.getByRole("tab", { name: "Board Finishes" }).click();
    await page.waitForTimeout(400);
    check((await page.locator(".pc-finish[data-locked]").count()) === 0, `${label}: demo shows all five finishes`);
    check((await page.locator(".pc-finish-swatch .pcf-trim").count()) === 4, `${label}: four swatches carry bezel hardware`);
    await page.addStyleTag({
      content: `.pc-town-scrim{position:absolute!important;align-items:flex-start!important;min-height:100%}
        .pc-town-sheet{max-height:none!important;overflow:visible!important;animation:none!important}
        .pc-glovebox-head{position:relative!important}
        .pc-finish-swatch::after{animation:none!important;opacity:0}`,
    });
    await page.waitForTimeout(200);
    await page.screenshot({ path: join(out, `glovebox-finishes-${label}.png`), fullPage: true });
    await page.locator(".pc-town-sheet").screenshot({ path: join(out, `glovebox-finishes-${label}-sheet.png`) });
    await page.locator(".pc-finish").nth(3).screenshot({ path: join(out, `glovebox-card-neon-${label}.png`) });
    check(errors.length === 0, `${label}: sheet has no console errors ${errors.join(" | ")}`);
    await context.close();
  }
}

await browser.close();
console.log(failures.length ? `\n${failures.length} failure(s)` : "\nall checks passed");
process.exit(failures.length ? 1 : 0);
