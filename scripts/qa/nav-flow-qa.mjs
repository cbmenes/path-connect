#!/usr/bin/env node
// Visual check for the shared top bar, map-hub pills, mid-puzzle Glovebox,
// Daily, and Power Surge intro. Saves screenshots and prints a JSON report.
//   node scripts/qa/nav-flow-qa.mjs [--url http://127.0.0.1:8080] [--out dir]
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const url = arg("--url", "http://127.0.0.1:8080");
const out = arg("--out", "/opt/cursor/artifacts/nav-flow");
mkdirSync(out, { recursive: true });

const VIEWPORTS = [
  { name: "se", width: 375, height: 667, mobile: true },
  { name: "phone", width: 390, height: 844, mobile: true },
  { name: "desktop", width: 1280, height: 800, mobile: false },
];

const failures = [];
const check = (ok, message) => {
  if (!ok) failures.push(message);
  console.log(`${ok ? "ok  " : "FAIL"} ${message}`);
};

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH ?? "/opt/google/chrome/chrome",
  args: ["--no-sandbox"],
});

async function open(viewport, { unlocked = 9, query = "" } = {}) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    isMobile: viewport.mobile,
    hasTouch: viewport.mobile,
  });
  await context.addInitScript((level) => {
    localStorage.clear();
    localStorage.setItem("path-connect-progress", JSON.stringify({ level, unlocked: level }));
    localStorage.setItem("path-connect-onboarded", "1");
    localStorage.setItem("path-connect-source-tip", "1");
    localStorage.setItem("path-connect-town", JSON.stringify({ introSeen: true, arrivalsSeen: [1], routeCompleteSeen: false }));
  }, unlocked);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto(`${url}/${query}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  return { context, page, errors };
}

async function shot(page, name) {
  await page.screenshot({ path: join(out, `${name}.png`) });
}

async function bar(page) {
  return page.evaluate(() => {
    const buttons = [...document.querySelectorAll(".pc-app-bar button")].filter((b) => b.offsetParent);
    const boxes = buttons.map((b) => {
      const r = b.getBoundingClientRect();
      return { label: b.getAttribute("aria-label") ?? b.textContent?.trim(), w: Math.round(r.width), h: Math.round(r.height) };
    });
    const titleEl = document.querySelector(".pc-app-heading, .pc-level-title");
    const title = titleEl?.textContent?.replace(/\s+/g, " ").trim() ?? "";
    const titleBox = titleEl?.getBoundingClientRect();
    const slot = document.querySelector(".pc-app-title")?.getBoundingClientRect();
    const pills = [...document.querySelectorAll(".pc-hub-pill")].map((b) => b.textContent?.replace(/\s+/g, " ").trim());
    const modes = document.querySelectorAll(".pc-modes").length;
    const text = document.body.innerText;
    return {
      boxes,
      title,
      titleW: Math.round(titleBox?.width ?? 0),
      titleH: Math.round(titleBox?.height ?? 0),
      slot: Math.round(slot?.width ?? 0),
      pills,
      modes,
      counts: /\/\s*320|\/\s*40\b/.test(text),
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    };
  });
}

for (const vp of VIEWPORTS) {
  const { context, page, errors } = await open(vp);
  await page.locator(".pc-town-bar").waitFor();
  let info = await bar(page);
  check(info.boxes.some((b) => b.label === "Back to Route 66"), `${vp.name} town: back to the road`);
  check(info.boxes.some((b) => /Glovebox/.test(b.label ?? "")), `${vp.name} town: glovebox`);
  check(info.boxes.some((b) => b.label === "Settings"), `${vp.name} town: settings`);
  check(info.slot >= 120 && info.titleH >= 16, `${vp.name} town: title has room (${info.title} slot ${info.slot}px)`);
  check(info.boxes.every((b) => b.w >= 44 && b.h >= 44), `${vp.name} town: tap targets ${info.boxes.map((b) => `${b.label} ${b.w}x${b.h}`).join(", ")}`);
  check(
    info.boxes.filter((b) => /Glovebox|Settings/.test(b.label ?? "")).every((b) => b.w <= 72),
    `${vp.name} town: icon buttons stay compact`,
  );
  check(info.pills.length === 2 && /Daily/.test(info.pills[0]) && /Surge/.test(info.pills[1]), `${vp.name} town: Daily and Surge pills`);
  check(info.modes === 0, `${vp.name} town: no mode switch`);
  check(!info.counts && !info.overflow, `${vp.name} town: no level counts or overflow`);
  await shot(page, `${vp.name}-town`);

  await page.getByRole("button", { name: "Settings" }).click();
  await page.locator(".pc-menu").waitFor();
  const menuText = await page.locator(".pc-menu").innerText();
  const menuFit = await page.evaluate(() => {
    const menu = document.querySelector(".pc-menu");
    const box = menu.getBoundingClientRect();
    const item = menu.querySelector("button");
    return {
      left: box.left,
      right: box.right,
      itemOverflow: item.scrollWidth > item.clientWidth + 1,
    };
  });
  check(/Play today's Daily/.test(menuText) && /Power Surge/.test(menuText), `${vp.name} town: settings lists Daily and Surge`);
  check(!/Glovebox/.test(menuText), `${vp.name} town: settings does not repeat Glovebox`);
  check(menuFit.left >= -1 && menuFit.right <= vp.width + 1 && !menuFit.itemOverflow, `${vp.name} town: settings menu fits (${Math.round(menuFit.left)}–${Math.round(menuFit.right)})`);
  await shot(page, `${vp.name}-town-settings`);
  await page.keyboard.press("Escape");

  await page.getByRole("button", { name: "Back to Route 66" }).click();
  await page.locator(".pc-road-map").waitFor();
  await page.waitForTimeout(500);
  info = await bar(page);
  const roadText = await page.locator(".pc-road").innerText();
  check(/Route 66/.test(info.title) && info.titleW >= 80, `${vp.name} road: title has room (${info.titleW}px)`);
  check(info.pills.length === 2, `${vp.name} road: hub pills`);
  check(!/\/\s*320|\/\s*40\b/.test(roadText), `${vp.name} road: no /320 or /40`);
  await shot(page, `${vp.name}-road`);

  await page.getByRole("button", { name: /Back to / }).click();
  await page.locator(".pc-town").waitFor();
  const next = page.locator(".pc-cta-next, .pc-town-panel .pc-cta").first();
  await next.click();
  await page.locator(".pc-shell .pc-board").waitFor();
  await page.waitForTimeout(400);
  info = await bar(page);
  check(info.pills.length === 0, `${vp.name} puzzle: no hub pills during play`);
  check(info.modes === 0, `${vp.name} puzzle: no Levels | Daily | Surge switch`);
  check((info.title?.length ?? 0) > 2 && info.titleW >= 100, `${vp.name} puzzle: job title has room (${info.title} ${info.titleW}px)`);
  const sub = await page.locator(".pc-level-sub").innerText().catch(() => "");
  check(sub.length > 0, `${vp.name} puzzle: building and town visible (${sub})`);
  await shot(page, `${vp.name}-campaign`);

  await page.getByRole("button", { name: /Glovebox/ }).click();
  await page.locator(".pc-glovebox-sheet").waitFor();
  await page.waitForTimeout(300);
  check(await page.locator(".pc-board").count(), `${vp.name} puzzle: board stays mounted under Glovebox`);
  await shot(page, `${vp.name}-glovebox`);
  await page.keyboard.press("Escape");
  await page.locator(".pc-glovebox-sheet").waitFor({ state: "detached" });

  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByRole("menuitem", { name: "Play today's Daily" }).click();
  await page.waitForFunction(() => document.querySelector(".pc-shell")?.getAttribute("data-mode") === "daily");
  await page.waitForTimeout(300);
  info = await bar(page);
  check(/Daily/.test(info.title) || (await page.locator(".pc-board").getAttribute("aria-label")) === "Daily board", `${vp.name} daily: daily board`);
  await shot(page, `${vp.name}-daily`);

  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByRole("menuitem", { name: "Power Surge" }).click();
  await page.locator(".pc-surge").waitFor();
  await page.waitForTimeout(300);
  const back = await page.locator(".pc-surge .pc-app-back").getAttribute("aria-label");
  check(back === "Back to Daily", `${vp.name} surge: returns to Daily (${back})`);
  check(await page.locator(".pc-surge .pc-glovebox-btn").count(), `${vp.name} surge intro: glovebox`);
  await shot(page, `${vp.name}-surge`);
  check(errors.length === 0, `${vp.name}: no console errors ${errors.join(" | ")}`);
  await context.close();
}

// Early levels stay quiet. A rally preview still forces the strip.
{
  const { context, page } = await open(VIEWPORTS[1], { unlocked: 2 });
  await page.locator(".pc-town-bar").waitFor();
  const quiet = await page.evaluate(() => ({
    rally: document.querySelectorAll(".pc-rally-strip").length,
    surgeDot: document.querySelectorAll(".pc-hub-pill-surge .pc-surge-dot").length,
  }));
  check(quiet.rally === 0 && quiet.surgeDot === 0, `before level 3: rally hidden and surge dot off`);
  await shot(page, "phone-early-quiet");
  await context.close();
}
{
  const { context, page } = await open(VIEWPORTS[1], { unlocked: 2, query: "?rally=1" });
  await page.locator(".pc-town-bar").waitFor();
  await page.waitForTimeout(400);
  check((await page.locator(".pc-rally-strip").count()) > 0, "rally preview shows the strip before level 3");
  await shot(page, "phone-rally-preview");
  await context.close();
}

await browser.close();
writeFileSync(join(out, "report.json"), JSON.stringify({ failures }, null, 2));
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("Nav flow visual checks passed.");
