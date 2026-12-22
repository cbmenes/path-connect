#!/usr/bin/env node
// End-to-end QA for the Route 66 hub: road map contrast and Next job, the puzzle's "Job X of 8"
// building card, crew lines across consecutive levels, the building-restored celebration, the
// desktop road map's centering and locked-town notes, the phone board tools, the first launch,
// and the Daily banner and calendar.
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
  await page.getByRole("button", { name: "Back to Route 66" }).click();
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
    if (level % 8 !== 0) await page.locator('.pc-next[data-action="continue"]').click();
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

// 6. Desktop road map: the active town is centered, locked towns answer with a crew note.
{
  const { context, page, errors } = await open({ level: 89, unlocked: 89 }, { width: 1280, height: 800 });
  await page.getByRole("button", { name: "Back to Route 66" }).click();
  await page.locator(".pc-road svg.pc-road-map [data-town]").first().waitFor();
  await page.waitForTimeout(1200);
  const placed = await page.evaluate(() => {
    const scroller = document.querySelector(".pc-road-scroll");
    const stop = document.querySelector('.pc-road svg.pc-road-map [data-town="3"]');
    const box = scroller.getBoundingClientRect();
    const mark = stop.getBoundingClientRect();
    return { offset: mark.top + mark.height / 2 - (box.top + box.height / 2), scrollable: scroller.scrollHeight > scroller.clientHeight };
  });
  check(placed.scrollable, "1280x800 road map scrolls instead of cropping the map");
  check(Math.abs(placed.offset) < 120, `1280x800 road map centers Bluebird Lake (off by ${Math.round(placed.offset)}px)`);
  check((await page.getByText("Replay intro").count()) === 0, "no Replay intro link on the road map");
  await page.locator('.pc-road svg.pc-road-map [data-town="4"]').click();
  const toast = page.locator(".pc-road-toast");
  await toast.waitFor({ timeout: 2000 });
  const note = await toast.innerText();
  check(/Restore Bluebird Lake to unlock Riverton!/.test(note), `locked Riverton answers: ${note.replace(/\n/g, ": ")}`);
  check((await page.locator(".pc-town").count()) === 0, "a locked town does not open");
  const road = await page.locator(".pc-road").innerText();
  check(!/\/\s*320|\/\s*40\b/.test(road), "desktop road shows no /320 or /40 level counts");
  await page.screenshot({ path: join(out, "6-road-desktop.png") });
  await page.waitForTimeout(3800);
  check((await toast.count()) === 0, "the crew note clears on its own");
  check(errors.length === 0, `desktop road: no console errors ${errors.join(" | ")}`);
  await context.close();
}

// 7. Phone board tools and an ordinary win: Undo, Restart, callout, one-tap Next job.
{
  const { context, page, errors } = await open({ level: 10, unlocked: 10 });
  if (!(await page.locator(".pc-shell").count())) await page.locator(".pc-cta-next").click();
  await page.locator(".pc-shell").waitFor();
  const bar = page.locator(".pc-phone-bar");
  check(await bar.isVisible(), "phone puzzle shows the Undo / Restart / Hint bar");
  const undo = bar.locator('[data-action="undo"]');
  check(await undo.isDisabled(), "Undo starts disabled");
  const turns = () => page.locator(".pc-hud-stats .text-pc-muted").innerText();
  const spinOf = (i) => page.locator(`.pc-tile[data-index="${i}"] .pc-spin`).getAttribute("style");
  const first = taps[10].findIndex((n) => n > 0);
  const before = await spinOf(first);
  await page.locator(`.pc-tile[data-index="${first}"]`).click({ force: true });
  await page.locator(`.pc-tile[data-index="${first}"]`).click({ force: true });
  check((await turns()) === "2 turns", "two taps count two turns");
  await undo.click();
  check((await turns()) === "1 turn", "Undo gives one turn back");
  await undo.click();
  check((await turns()) === "0 turns" && (await spinOf(first)) === before, "Undo turns the tile back to where it was");
  check(await undo.isDisabled(), "Undo is spent once the attempt is back at the start");
  await page.locator(`.pc-tile[data-index="${first}"]`).click({ force: true });
  await bar.locator('[data-action="restart"]').click();
  check((await turns()) === "0 turns" && (await undo.isDisabled()), "Restart clears the turns and the undo stack");
  await solve(page);
  const callout = page.locator(".pc-win-callout");
  check(await callout.isVisible(), "an ordinary win shows a callout");
  check(/fix · \d+ turns?/i.test(await callout.innerText()), `callout reads "${await callout.innerText()}"`);
  check((await page.locator(".pc-win-burst").count()) === 1, "an ordinary win plays a sparkle burst");
  await page.waitForTimeout(700);
  await page.screenshot({ path: join(out, "7-job-win.png") });
  await page.locator('.pc-next[data-action="next-job"]').click();
  await dismissAd(page);
  await page.waitForFunction(() => document.querySelector(".pc-shell")?.getAttribute("data-level") === "11");
  check(true, "Next job on the win bar starts the next job in one tap");
  check((await page.locator(".pc-moment").count()) === 0, "no full-screen moment for an ordinary job");
  check(errors.length === 0, `board tools: no console errors ${errors.join(" | ")}`);
  await context.close();
}

// 8. First launch: one welcome card, then How to play on Level 1, then the Porch Light reveal
// without a tap, and no lesson again on Level 2.
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.addInitScript(() => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    localStorage.clear();
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(url, { waitUntil: "networkidle" });
  const start = page.getByRole("button", { name: /Start restoring/ });
  await start.waitFor({ timeout: 4000 });
  check((await page.locator(".pc-intro-scene").count()) === 1, "first launch shows a single welcome card, not the 3-scene intro");
  check((await page.getByRole("button", { name: /Skip/ }).count()) === 1, "the welcome card can be skipped");
  check((await page.locator(".pc-lesson").count()) === 0, "How to play waits until the welcome card is gone");
  await start.click();
  await page.locator(".pc-shell").waitFor();
  check((await page.locator(".pc-shell").getAttribute("data-level")) === "1", "Start restoring lands on Level 1 in one tap");
  const lesson = page.locator(".pc-lesson");
  await lesson.waitFor({ timeout: 4000 }).catch(() => {});
  check(await lesson.isVisible(), "How to play opens on Level 1 for a brand-new player");
  check((await page.locator(".pc-shell").getAttribute("data-level")) === "1", "the lesson sits over Level 1, not a later level");
  await page.screenshot({ path: join(out, "8-first-lesson.png") });
  await lesson.getByRole("button", { name: /Next/ }).click();
  await lesson.getByRole("button", { name: /Start playing/ }).click();
  await lesson.waitFor({ state: "detached", timeout: 2000 });
  check(
    await page.evaluate(() => localStorage.getItem("path-connect-onboarded") === "1"),
    "finishing the lesson marks the player as onboarded",
  );
  await solve(page);
  await page.locator(".pc-moment").waitFor({ timeout: 4000 });
  check(await page.getByRole("button", { name: /See Maple Falls/ }).isVisible(), "the Porch Light reveal opens on its own after Level 1");
  await page.getByRole("button", { name: /See Maple Falls/ }).click();
  await page.locator(".pc-town").waitFor();
  check(true, "one tap from the reveal reaches Maple Falls");
  await page.locator(".pc-cta-next").click();
  await page.waitForFunction(() => document.querySelector(".pc-shell")?.getAttribute("data-level") === "2");
  await page.waitForTimeout(600);
  check((await page.locator(".pc-lesson").count()) === 0, "How to play does not come back on Level 2");
  check(errors.length === 0, `first launch: no console errors ${errors.join(" | ")}`);
  await context.close();
}

// 9. Daily: the banner waits for Level 5, the streak pill opens the calendar.
{
  for (const [unlocked, shown] of [[4, false], [5, true]]) {
    const { context, page } = await open({ level: unlocked, unlocked });
    if (!(await page.locator(".pc-shell").count())) await page.locator(".pc-cta-next").click();
    await page.locator(".pc-shell").waitFor();
    await page.waitForTimeout(300);
    check((await page.locator(".pc-daily-go").count() > 0) === shown, `Daily banner ${shown ? "shows" : "hides"} at ${unlocked - 1} levels done`);
    await context.close();
  }
  const { context, page, errors } = await open({ level: 12, unlocked: 12 });
  if (!(await page.locator(".pc-shell").count())) await page.locator(".pc-cta-next").click();
  await page.locator(".pc-shell").waitFor();
  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByRole("menuitem", { name: "Play today's Daily" }).click();
  await page.locator(".pc-streak-chip").click();
  const sheet = page.locator(".pc-cal-sheet");
  await sheet.waitFor();
  check((await sheet.locator(".pc-cal-day").count()) >= 28, "the calendar shows the whole month");
  check((await sheet.locator(".pc-cal-badge").count()) === 3, "3, 7 and 30-day milestone badges");
  check(/Freeze/.test(await sheet.innerText()), "the calendar shows the streak freeze");
  await page.keyboard.press("Escape");
  check((await sheet.count()) === 0, "Escape closes the calendar");
  check(errors.length === 0, `daily: no console errors ${errors.join(" | ")}`);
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
