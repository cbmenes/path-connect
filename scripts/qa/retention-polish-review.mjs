#!/usr/bin/env node
// Four-panel review shot of the layout fixes and retention upgrades, taken from a running build:
// the desktop road map mid-game, the desktop building card, the phone board tools, and the phone
// Daily calendar beside the Maple Falls map bottom.
//   node scripts/qa/retention-polish-review.mjs [--url http://127.0.0.1:8081] [--out dir] [--composite file.png]
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const url = arg("--url", "http://127.0.0.1:8081");
const out = arg("--out", "screenshots/retention-polish");
const composite = arg("--composite", join(out, "retention-polish-review.png"));
mkdirSync(out, { recursive: true });

const failures = [];
const check = (ok, message) => {
  if (!ok) failures.push(message);
  console.log(`${ok ? "ok  " : "FAIL"} ${message}`);
};

const browser = await chromium.launch();

/** A recent run of Dailies with one day saved by the streak freeze, so the calendar has a story. */
function seedDaily() {
  const key = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const ago = (n) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return key(d);
  };
  const days = {};
  for (const n of [1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 14, 15]) days[ago(n)] = { seconds: 40 + n * 7, turns: 20 + n };
  localStorage.setItem("path-connect-daily-stats", JSON.stringify({ bestSeconds: 47, bestTurns: 21, days, streak: 0, longest: 0 }));
  localStorage.setItem("path-connect-daily-freeze", JSON.stringify({ available: 0, frozen: [ago(5)] }));
}

async function open(progress, viewport, mobile, extra = "") {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: mobile, hasTouch: mobile });
  await context.addInitScript(`(() => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    localStorage.clear();
    localStorage.setItem("path-connect-progress", ${JSON.stringify(JSON.stringify(progress))});
    localStorage.setItem("path-connect-onboarded", "1");
    localStorage.setItem("path-connect-source-tip", "1");
    ${extra}
  })();`);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(url, { waitUntil: "networkidle" });
  return { context, page, errors };
}

const desktop = { width: 1280, height: 800 };
const phone = { width: 390, height: 844 };

// 1. Desktop road map, mid-game.
{
  const { context, page, errors } = await open({ level: 92, unlocked: 92 }, desktop, false);
  await page.getByRole("button", { name: "Back to Route 66" }).click();
  await page.locator(".pc-road svg.pc-road-map [data-town]").first().waitFor();
  await page.waitForTimeout(1400);
  const lit = await page.evaluate(() => {
    const scroller = document.querySelector(".pc-road-scroll").getBoundingClientRect();
    const stop = document.querySelector('.pc-road svg.pc-road-map [data-town="3"]').getBoundingClientRect();
    return stop.top >= scroller.top && stop.bottom <= scroller.bottom;
  });
  check(lit, "road map: the active town is in view at 1280x800");
  check((await page.getByText("Replay intro").count()) === 0, "road map: no Replay intro link");
  check(!/\/\s*320|\/\s*40\b/.test(await page.locator(".pc-road").innerText()), "road map: no /320 or /40 counts");
  await page.screenshot({ path: join(out, "1-road-desktop.png") });
  check(errors.length === 0, `road map: no console errors ${errors.join(" | ")}`);
  await context.close();
}

// 2. Desktop building card from "Job X of 8".
{
  const { context, page, errors } = await open({ level: 92, unlocked: 92 }, desktop, false);
  await page.locator(".pc-town-panel .pc-cta, .pc-cta-next").first().click();
  await page.locator(".pc-shell .pc-level-pick").click();
  const sheet = page.locator(".pc-card-sheet");
  await sheet.waitFor();
  await page.waitForTimeout(900);
  const fit = await page.evaluate(() => {
    const vh = window.innerHeight;
    const inView = (el) => {
      const r = el?.getBoundingClientRect();
      return Boolean(r && r.top >= 0 && r.bottom <= vh);
    };
    const list = document.querySelector(".pc-card-sheet .pc-jobs").getBoundingClientRect();
    const row = document.querySelector(".pc-card-sheet .pc-job[aria-current='true']")?.getBoundingClientRect();
    return {
      cta: inView(document.querySelector(".pc-card-sheet .pc-cta")),
      nav: inView(document.querySelector(".pc-card-sheet .pc-card-nav")),
      active: Boolean(row && row.top >= list.top - 1 && row.bottom <= list.bottom + 1),
    };
  });
  check(fit.cta && fit.nav, "building card: Start and the footer actions are on screen at 1280x800");
  check(fit.active, "building card: the job on the board is visible in the job list");
  await page.screenshot({ path: join(out, "2-card-desktop.png") });
  check(errors.length === 0, `building card: no console errors ${errors.join(" | ")}`);
  await context.close();
}

// 3. Phone puzzle with the board tools.
{
  const { context, page, errors } = await open({ level: 5, unlocked: 5 }, phone, true);
  if (!(await page.locator(".pc-shell").count())) await page.locator(".pc-cta-next").click();
  await page.locator(".pc-shell").waitFor();
  await page.locator('.pc-tile[data-index="1"]').click({ force: true });
  await page.locator('.pc-tile[data-index="7"]').click({ force: true });
  await page.waitForTimeout(500);
  check(await page.locator(".pc-phone-bar").isVisible(), "phone: Undo / Restart / Hint bar under the board");
  check(!(await page.locator(".pc-level-name .pc-new").isVisible()), "phone: no truncated New: chip");
  check((await page.locator(".pc-shell").getByText("Privacy").count()) === 0, "phone: no Privacy footer on the puzzle");
  await page.screenshot({ path: join(out, "3-phone-tools.png") });
  check(errors.length === 0, `phone tools: no console errors ${errors.join(" | ")}`);
  await context.close();
}

// 4. Phone Daily calendar, and the Maple Falls map bottom clearing Next job.
{
  const { context, page, errors } = await open({ level: 12, unlocked: 12 }, phone, true, `(${seedDaily})();`);
  if (!(await page.locator(".pc-shell").count())) await page.locator(".pc-cta-next").click();
  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByRole("menuitem", { name: "Play today's Daily" }).click();
  await page.locator(".pc-streak-chip").click();
  await page.locator(".pc-cal-sheet").waitFor();
  await page.waitForTimeout(500);
  check((await page.locator(".pc-cal-badge").count()) === 3, "calendar: 3, 7 and 30-day badges");
  await page.screenshot({ path: join(out, "4a-calendar.png") });
  check(errors.length === 0, `calendar: no console errors ${errors.join(" | ")}`);
  await context.close();
}
{
  const { context, page, errors } = await open({ level: 5, unlocked: 5 }, phone, true);
  await page.locator(".pc-town-scroll").waitFor();
  await page.waitForTimeout(800);
  await page.locator(".pc-town-scroll").evaluate((el) => {
    el.style.scrollBehavior = "auto";
    el.scrollTop = el.scrollHeight;
  });
  await page.waitForTimeout(500);
  const clear = await page.evaluate(() => {
    const cta = document.querySelector(".pc-town-cta").getBoundingClientRect();
    const spots = [...document.querySelectorAll(".pc-hotspot")].map((el) => el.getBoundingClientRect());
    const lowest = spots.reduce((a, b) => (b.bottom > a.bottom ? b : a));
    return lowest.bottom <= cta.top;
  });
  check(clear, "town map: the lowest building and its label clear the Next job bar");
  await page.screenshot({ path: join(out, "4b-town-bottom.png") });
  check(errors.length === 0, `town map: no console errors ${errors.join(" | ")}`);
  await context.close();
}

{
  const img = (file) => `data:image/png;base64,${readFileSync(join(out, file)).toString("base64")}`;
  const page = await browser.newPage({ viewport: { width: 1380, height: 1200 }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><style>
    body{margin:0;padding:30px;background:#ece4d6;font:600 15px system-ui,sans-serif;color:#4a3a2c}
    h1{margin:0 0 4px;font-size:21px}
    p.sub{margin:0 0 20px;color:#7a6650;font-weight:600}
    .grid{display:grid;grid-template-columns:640px 640px;gap:26px 40px}
    figure{margin:0}
    img{display:block;border-radius:14px;box-shadow:0 10px 26px -12px #0007;background:#fff}
    .wide img{width:640px}
    .phones{display:flex;gap:22px;justify-content:center}
    .phones img{width:296px}
    figcaption{margin-top:10px;line-height:1.35;text-align:center}
    figcaption b{color:#b2432f}
  </style>
  <h1>Path Connect · layout fixes and retention upgrades</h1>
  <p class="sub">Production build · desktop 1280×800 · phone 390×844</p>
  <div class="grid">
    <figure class="wide"><img src="${img("1-road-desktop.png")}"><figcaption><b>1</b> · Road map opens centered on the lit town being worked; no Replay intro link</figcaption></figure>
    <figure class="wide"><img src="${img("2-card-desktop.png")}"><figcaption><b>2</b> · Building card fits: shorter art, scrolling job list, Start and footer pinned</figcaption></figure>
    <figure><div class="phones"><img src="${img("3-phone-tools.png")}"></div><figcaption><b>3</b> · Undo / Restart / Hint pill bar under the board; no New: chip, no Privacy footer</figcaption></figure>
    <figure><div class="phones"><img src="${img("4a-calendar.png")}"><img src="${img("4b-town-bottom.png")}"></div><figcaption><b>4</b> · Daily calendar with streak, freeze and milestones · Maple Falls bottom label clears Next job</figcaption></figure>
  </div>`);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete));
  await page.locator("body").screenshot({ path: composite });
  await page.close();
}

await browser.close();
console.log(`composite: ${composite}`);
if (failures.length) {
  console.error(`\n${failures.length} check(s) failed:\n${failures.join("\n")}`);
  process.exit(1);
}
console.log("\nAll retention polish review checks passed.");
