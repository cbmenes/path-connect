#!/usr/bin/env node
// End-to-end QA for the Route 66 hub: road map contrast and Next job, the puzzle's "Job X of 8"
// building card, crew lines across consecutive levels, and the building-restored celebration.
//   node scripts/qa/route66-polish-qa.mjs [--url http://127.0.0.1:8081] [--out dir] [--composite file.png]
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const url = arg("--url", "http://127.0.0.1:8080");
const out = arg("--out", "screenshots/route66-polish");
const composite = arg("--composite", null);
mkdirSync(out, { recursive: true });

/** Turns per tile to solve each level, read from the level data. */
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
       LEVELS.forEach((lv, i) => { t[i + 1] = lv.tiles.map((x) => (x.fixed ? 0 : turnsToSolve(x.kind, x.initial, x.solution))); });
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

async function open(progress, viewport = { width: 390, height: 844 }) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.addInitScript((seed) => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    localStorage.clear();
    localStorage.setItem("path-connect-progress", JSON.stringify(seed));
    localStorage.setItem("path-connect-onboarded", "1");
    localStorage.setItem("path-connect-source-tip", "1");
  }, progress);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(url, { waitUntil: "networkidle" });
  return { context, page, errors };
}

async function dismissAd(page) {
  if (await page.locator(".pc-ad-watch").count()) {
    await page.locator(".pc-ad-watch").click();
    await page.waitForTimeout(250);
  }
}

async function solve(page) {
  const level = await page.locator(".pc-shell").getAttribute("data-level");
  for (const [i, n] of taps[level].entries()) {
    for (let k = 0; k < n; k++) await page.locator(`.pc-tile[data-index="${i}"]`).click({ force: true });
  }
  await page.waitForFunction(() => document.querySelector(".pc-shell")?.getAttribute("data-phase") === "won");
  return Number(level);
}

// 1. Route 66 road map: two towns restored, the third in progress.
{
  const { context, page, errors } = await open({ level: 89, unlocked: 89 }, { width: 390, height: 844 });
  check((await page.locator(".pc-town").count()) === 1, "a returning player lands on the town map");
  check((await page.getByRole("button", { name: "All jobs list" }).count()) === 0, "the town map has no text-list picker");
  await page.locator(".pc-town-route").click();
  await page.locator(".pc-road svg.pc-road-map [data-town]").first().waitFor();
  await page.waitForTimeout(700);
  const states = await page.$$eval(".pc-road svg.pc-road-map [data-town]", (els) => els.map((e) => e.getAttribute("data-state")));
  check(states.join(",") === "finished,finished,current,locked,locked,locked,locked,locked", `road stop states ${states}`);
  const text = await page.locator(".pc-road").innerText();
  check(!/\/\s*320|\/\s*40\b/.test(text), "no /320 or /40 level counts on the road");
  const svgText = await page.locator(".pc-road svg.pc-road-map").textContent();
  check(!/\/320|\/40\b/.test(svgText ?? ""), "no /320 or /40 level counts inside the road map art");
  check(await page.locator(".pc-road-cta .pc-cta-next").isVisible(), "road map shows a bottom Next job button");
  await page.screenshot({ path: join(out, "1-road.png") });
  await page.locator(".pc-road-cta .pc-cta-next").click();
  await page.locator(".pc-shell").waitFor();
  check((await page.locator(".pc-shell").getAttribute("data-level")) === "89", "Next job on the road opens the active job in one tap");
  check(errors.length === 0, `road: no console errors ${errors.join(" | ")}`);
  await context.close();
}

// 2–4. Level 8 of Henderson Cottage: the building card, then the celebration.
{
  const { context, page, errors } = await open({ level: 8, unlocked: 8 });
  if (!(await page.locator(".pc-shell").count())) await page.locator(".pc-cta-next").click();
  await page.locator(".pc-shell .pc-level-pick").click();
  const sheet = page.locator(".pc-card-sheet");
  await sheet.waitFor();
  await page.waitForTimeout(500);
  check((await sheet.locator(".pc-job").count()) === 8, "Job 8 of 8 opens the building's 8-job card");
  check((await sheet.locator(".pc-card-title").innerText()) === "Henderson Cottage", "card is the current building");
  check((await sheet.locator(".pc-job[aria-current='true']").count()) === 1, "the job on the board is marked");
  check((await sheet.locator(".pc-card-nav button").count()) === 2, "card steps out to the town map and Route 66");
  check((await page.locator(".pc-list-sheet").count()) === 0, "no flat 320-level text list");
  await page.screenshot({ path: join(out, "2-card.png") });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);

  await solve(page);
  // No Continue tap: the celebration must open on its own after the win beat.
  await page.locator(".pc-moment[data-tone='burst']").waitFor({ timeout: 4000 });
  check(true, "building celebration opens on its own after solving Job 8 of 8");
  await page.waitForTimeout(900);
  check((await page.locator(".pc-ad").count()) === 0, "no ad break covers the celebration");
  const ribbon = await page.locator(".pc-restored-ribbon").innerText();
  check(/building restored/i.test(ribbon), `ribbon reads "${ribbon}"`);
  check((await page.locator(".pc-restored-name").innerText()) === "Henderson Cottage", "names the building");
  check(/All 8 jobs complete/.test(await page.locator(".pc-restored-sub").innerText()), "says all 8 jobs complete");
  check((await page.locator(".pc-skip").count()) === 0, "no Skip on the first celebration");
  await page.waitForTimeout(2400);
  check(await page.locator(".pc-restored-art[data-lit]").isVisible(), "restored building art is lit");
  const actions = await page.locator(".pc-restored-actions").innerText();
  check(/Back to Maple Falls/.test(actions) && /Next building/.test(actions), `actions: ${actions.replace(/\n/g, " / ")}`);
  const box = await page.locator(".pc-moment").boundingBox();
  check(box && box.width >= 389 && box.height >= 843, "celebration is full screen");
  await page.screenshot({ path: join(out, "3-celebration.png") });
  await page.getByRole("button", { name: /Next building/ }).click();
  await page.waitForTimeout(400);
  await dismissAd(page);
  await page.locator(".pc-shell").waitFor();
  check((await page.locator(".pc-shell").getAttribute("data-level")) === "9", "Next building starts Miller House");
  check(errors.length === 0, `celebration: no console errors ${errors.join(" | ")}`);
  await context.close();
}

// 5. Crew lines across consecutive levels, through the next building's celebration.
{
  const { context, page, errors } = await open({ level: 9, unlocked: 9 });
  if (!(await page.locator(".pc-shell").count())) await page.locator(".pc-cta-next").click();
  const lines = [];
  for (let i = 0; i < 8; i++) {
    await page.locator(".pc-shell").waitFor();
    const level = await solve(page);
    if (level % 8 !== 0) await page.locator(".pc-next").click();
    const moment = page.locator(".pc-moment");
    await page.locator(".pc-moment, .pc-ad").first().waitFor({ timeout: 4000 });
    await dismissAd(page);
    await moment.waitFor({ timeout: 4000 });
    await page.waitForTimeout(level % 8 === 0 ? 2800 : 500);
    const bubble = (await moment.locator(".pc-bubble").first().innerText()).replace(/\n/g, ": ");
    lines.push(`${level} ${bubble}`);
    if (level % 8 === 0) {
      await page.screenshot({ path: join(out, "5-celebration-16.png") });
      break;
    }
    await moment.getByRole("button", { name: /Next job/ }).click();
    await page.waitForTimeout(300);
    await dismissAd(page);
  }
  console.log(lines.join("\n"));
  const texts = lines.map((l) => l.replace(/^\d+ /, ""));
  check(new Set(texts).size === texts.length, "a different crew line after every level");
  check(lines.length === 8 && lines[7].startsWith("16 "), "level 16 launched the Miller House celebration");
  check(errors.length === 0, `dialogue run: no console errors ${errors.join(" | ")}`);
  await context.close();
}

if (composite) {
  const img = (file) => `data:image/png;base64,${readFileSync(join(out, file)).toString("base64")}`;
  const page = await browser.newPage({ viewport: { width: 1320, height: 900 }, deviceScaleFactor: 1 });
  const cell = (file, title) =>
    `<figure><img src="${img(file)}"><figcaption>${title}</figcaption></figure>`;
  await page.setContent(`<!doctype html><style>
    body{margin:0;padding:28px;background:#e9e2d6;font:600 16px system-ui,sans-serif;color:#4a3a2c}
    h1{margin:0 0 18px;font-size:20px}
    .row{display:flex;gap:28px;align-items:flex-start}
    figure{margin:0;width:390px}img{display:block;width:390px;border-radius:14px;box-shadow:0 8px 24px -10px #0006}
    figcaption{margin-top:10px;text-align:center;line-height:1.35}
  </style><h1>Path Connect · Route 66 hub polish · production build · 390×844</h1>
  <div class="row">
    ${cell("1-road.png", "1 · Route 66 Road Map: lit restored towns, glowing active town, dark towns ahead, bottom Next job")}
    ${cell("2-card.png", "2 · Job 8 of 8 opens the Henderson Cottage building card")}
    ${cell("3-celebration.png", "3 · Building Restored celebration after solving Level 8")}
  </div>`);
  await page.locator("body").screenshot({ path: composite });
  await page.close();
}

await browser.close();
if (failures.length) {
  console.error(`\n${failures.length} check(s) failed:\n${failures.join("\n")}`);
  process.exit(1);
}
console.log("\nAll Route 66 polish checks passed.");
