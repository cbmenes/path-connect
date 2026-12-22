#!/usr/bin/env node
// Opens Level 5 in Levels and Daily mode at each target viewport and checks that the
// top bar's node meter never overlaps the title, NEW badge, subtitle or a header control,
// and that the board tools (the phone pill bar, or Undo in the wide footer) clear the board
// and stay inside the viewport and its safe-area insets.
//   node scripts/puzzle-header-check.mjs [--url http://127.0.0.1:8081] [--out dir]
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const url = arg("--url", "http://127.0.0.1:8080");
const out = arg("--out", "screenshots/puzzle-header");
mkdirSync(out, { recursive: true });

const VIEWPORTS = [
  { name: "phone-375", width: 375, height: 667, mobile: true },
  { name: "phone-390", width: 390, height: 844, mobile: true },
  { name: "tablet-portrait", width: 768, height: 1024, mobile: true },
  { name: "tablet-landscape", width: 1024, height: 768, mobile: true },
  { name: "phone-landscape", width: 844, height: 390, mobile: true },
  { name: "desktop", width: 1280, height: 800, mobile: false },
];

const LONG_TITLE = "Upstairs smoke detector";
const LONG_SUB = "Corner Drugstore & Soda Fountain · Starlight Beach";

const PARTS = {
  meter: ".pc-top .pc-meter",
  title: ".pc-top .pc-level-title",
  text: ".pc-top .pc-where > .min-w-0",
  badge: ".pc-top .pc-new",
  sub: ".pc-top .pc-level-sub",
  back: ".pc-top .pc-back-map",
  mark: ".pc-top .pc-where .pc-mark-icon",
  stats: ".pc-top .pc-hud-stats",
  modes: ".pc-top .pc-modes",
  daily: ".pc-top .pc-daily-ready",
  mute: ".pc-top .pc-mute",
  menu: ".pc-top .pc-menu-button",
};

async function seed(context) {
  await context.addInitScript(() => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    localStorage.clear();
    localStorage.setItem("path-connect-progress", JSON.stringify({ level: 5, unlocked: 5 }));
    localStorage.setItem("path-connect-onboarded", "1");
    localStorage.setItem("path-connect-source-tip", "1");
  });
}

async function openPuzzle(page) {
  await page.goto(url, { waitUntil: "networkidle" });
  if (!(await page.locator(".pc-shell").count())) {
    const play = page.locator("button", { hasText: /Doorbell chime|Play|Continue|Start/i }).first();
    await play.click();
    if (!(await page.locator(".pc-shell").count())) {
      await page
        .locator("button", { hasText: /Doorbell chime|Play|Start job/i })
        .first()
        .click();
    }
  }
  await page.locator(".pc-shell .pc-top").waitFor();
  await page.waitForTimeout(400);
}

async function measure(page) {
  return page.evaluate((parts) => {
    const boxes = {};
    for (const [key, sel] of Object.entries(parts)) {
      const el = document.querySelector(sel);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      if (
        r.width === 0 ||
        r.height === 0 ||
        style.display === "none" ||
        style.visibility === "hidden"
      )
        continue;
      boxes[key] = {
        x: r.x,
        y: r.y,
        w: r.width,
        h: r.height,
        text: el.textContent?.trim().slice(0, 60),
      };
    }
    const title = document.querySelector(parts.title);
    const lineHeight = title ? parseFloat(getComputedStyle(title).lineHeight) : 0;
    const top = document.querySelector(".pc-top")?.getBoundingClientRect();
    const board = document.querySelector(".pc-board")?.getBoundingClientRect();
    const tray = document.querySelector(".pc-tray")?.getBoundingClientRect();
    const bar = document.querySelector(".pc-phone-bar");
    const barBox = bar && getComputedStyle(bar).display !== "none" ? bar.getBoundingClientRect() : null;
    const probe = document.createElement("div");
    probe.style.cssText =
      "position:fixed;left:0;top:0;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);visibility:hidden";
    document.body.append(probe);
    const safe = getComputedStyle(probe);
    const insets = { top: parseFloat(safe.paddingTop), right: parseFloat(safe.paddingRight), bottom: parseFloat(safe.paddingBottom), left: parseFloat(safe.paddingLeft) };
    probe.remove();
    const undo = [...document.querySelectorAll(".pc-bottom .pc-tool")].find((b) => /Undo/.test(b.textContent ?? ""));
    const undoBox = undo?.getBoundingClientRect();
    return {
      bar: barBox && { x: barBox.x, y: barBox.y, w: barBox.width, h: barBox.height },
      barButtons: bar ? [...bar.querySelectorAll("button")].map((b) => b.textContent?.trim()) : [],
      tray: tray && { x: tray.x, y: tray.y, w: tray.width, h: tray.height },
      boardBox: board && { x: board.x, y: board.y, w: board.width, h: board.height },
      insets,
      viewport: { w: window.innerWidth, h: window.innerHeight },
      wideUndo: Boolean(undoBox && undoBox.width > 0 && getComputedStyle(undo).display !== "none"),
      legal: document.querySelectorAll(".pc-legal").length + [...document.querySelectorAll(".pc-shell a")].filter((a) => /privacy/i.test(a.textContent ?? "")).length,
      boxes,
      titleLines:
        title && lineHeight ? Math.round(title.getBoundingClientRect().height / lineHeight) : 0,
      headerHeight: top?.height ?? 0,
      headerBottom: top?.bottom ?? 0,
      boardTop: board?.top ?? 0,
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
    };
  }, PARTS);
}

const overlap = (a, b) =>
  Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > 0.5 &&
  Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > 0.5;

const browser = await chromium.launch();
const failures = [];
const report = [];
for (const vp of VIEWPORTS) {
  for (const mode of ["levels", "daily", "long"]) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 2,
      isMobile: vp.mobile,
      hasTouch: vp.mobile,
    });
    await seed(context);
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await openPuzzle(page);
    if (mode === "daily") {
      await page.getByRole("button", { name: "Settings" }).click();
      await page.getByRole("menuitem", { name: "Play today's Daily" }).click();
      await page.waitForTimeout(400);
    }
    if (mode === "long") {
      await page.evaluate(
        ([title, sub]) => {
          document.querySelector(".pc-top .pc-level-title").textContent = title;
          document.querySelector(".pc-top .pc-level-sub").textContent = sub;
        },
        [LONG_TITLE, LONG_SUB],
      );
      await page.waitForTimeout(100);
    }
    const m = await measure(page);
    const tag = `${vp.name} ${mode}`;
    const problems = [];
    const { boxes } = m;
    if (!boxes.meter) problems.push("node meter not visible");
    for (const [key, box] of Object.entries(boxes)) {
      if (key === "meter" || key === "text" || !boxes.meter) continue;
      if (overlap(boxes.meter, box)) problems.push(`meter overlaps ${key}`);
    }
    const text = ["title", "badge", "sub", "text"];
    const controls = ["back", "mark", "modes", "daily", "removeAds", "mute", "menu", "stats"];
    for (const t of text) {
      for (const c of controls) {
        if (boxes[t] && boxes[c] && overlap(boxes[t], boxes[c]))
          problems.push(`${t} overlaps ${c}`);
      }
    }
    if (boxes.text && boxes.text.w < 110)
      problems.push(`title column squeezed to ${Math.round(boxes.text.w)}px`);
    if (mode !== "daily" && vp.width >= 480 && !boxes.badge) problems.push("NEW badge missing");
    if (vp.width < 480 && boxes.badge) problems.push("truncated NEW chip shows under 480px");
    if (mode !== "daily" && !boxes.daily) problems.push("Daily pill missing");
    if (
      boxes.title &&
      boxes.badge &&
      boxes.badge.x + boxes.badge.w > boxes.text.x + boxes.text.w + 0.5
    )
      problems.push("badge spills out of the title column");
    if (m.titleLines > 2) problems.push(`title wraps to ${m.titleLines} lines`);
    if (m.overflowX) problems.push("horizontal overflow");
    if (m.boardTop < m.headerBottom) problems.push("header overlaps board");
    if (m.legal) problems.push("Privacy footer on the puzzle screen");
    if (vp.width < 720) {
      if (!m.bar) problems.push("phone tool bar missing");
      else {
        if (m.barButtons.join(",") !== "Undo,Restart,Hint") problems.push(`phone bar buttons ${m.barButtons.join(",")}`);
        if (m.boardBox && overlap(m.bar, m.boardBox)) problems.push("phone bar overlaps the board");
        if (m.tray && m.bar.y < m.tray.y + m.tray.h - 0.5) problems.push("phone bar sits over the board tray");
        if (m.bar.x < m.insets.left || m.bar.x + m.bar.w > m.viewport.w - m.insets.right) problems.push("phone bar leaves the viewport sides");
        if (m.bar.y + m.bar.h > m.viewport.h - m.insets.bottom) problems.push("phone bar below the viewport or safe area");
      }
    } else {
      if (m.bar) problems.push("phone tool bar shows on a wide screen");
      if (!m.wideUndo) problems.push("Undo missing from the wide footer");
    }
    if (errors.length) problems.push(`page errors: ${errors.join("; ")}`);
    const file = join(out, `${vp.name}-${mode}.png`);
    await page.screenshot({ path: file });
    await page.locator(".pc-top").screenshot({ path: join(out, `${vp.name}-${mode}-header.png`) });
    report.push({
      tag,
      barGap: m.bar && m.tray ? Math.round(m.bar.y - (m.tray.y + m.tray.h)) : "-",
      barBottomRoom: m.bar ? Math.round(m.viewport.h - m.insets.bottom - (m.bar.y + m.bar.h)) : "-",
      headerHeight: Math.round(m.headerHeight),
      textColumn: Math.round(boxes.text?.w ?? 0),
      titleLines: m.titleLines,
      problems,
    });
    if (problems.length) failures.push(`${tag}: ${problems.join(", ")}`);
    await context.close();
  }
}
const composite = arg("--composite", null);
if (composite) {
  const { readFileSync } = await import("node:fs");
  const shots = [
    ["Desktop · 1280×800", "desktop", 640],
    ["Tablet · 768×1024", "tablet-portrait", 384],
    ["Phone · 390×844", "phone-390", 195],
  ];
  const img = (file) => `data:image/png;base64,${readFileSync(join(out, file)).toString("base64")}`;
  const cell = ([label, name, width]) =>
    `<figure><img src="${img(`${name}-levels.png`)}" style="width:${width}px"><figcaption>${label}</figcaption></figure>`;
  const closeUp = ([label, name], width) =>
    `<figure><img class="hdr" src="${img(`${name}-levels-header.png`)}" style="width:${width}px"><figcaption>${label} · top bar</figcaption></figure>`;
  const page = await browser.newPage({
    viewport: { width: 1320, height: 600 },
    deviceScaleFactor: 2,
  });
  await page.setContent(`<!doctype html><style>
    body{margin:0;padding:24px;background:#e9e2d6;font:600 15px system-ui,sans-serif;color:#4a3a2c}
    h1{margin:0 0 16px;font-size:18px}
    .row{display:flex;gap:24px;align-items:flex-start}
    figure{margin:0}img{display:block;border-radius:10px;box-shadow:0 6px 20px -8px #0005}
    figcaption{margin-top:8px;text-align:center}
    .hdr{background:#f6f0e6;padding:10px}
    .closeups{display:grid;gap:18px;margin-bottom:28px}
    .closeups .pair{display:flex;gap:24px;align-items:flex-start}
  </style><h1>Puzzle header · Level 5 “Doorbell chime” · Levels mode with Today's Daily is ready</h1>
  <div class="closeups">${closeUp(shots[0], 1252)}<div class="pair">${closeUp(shots[1], 760)}${closeUp(shots[2], 468)}</div></div>
  <div class="row">${shots.map(cell).join("")}</div>`);
  await page.locator("body").screenshot({ path: composite });
  await page.close();
}
await browser.close();
console.table(report.map(({ problems, ...r }) => ({ ...r, ok: problems.length === 0 })));
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("All puzzle header checks passed.");
