import puppeteer from "puppeteer-core";
const browser = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--no-sandbox"],
});
const page = await browser.newPage();
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("requestfailed", (r) => errors.push("failed: " + r.url()));
await page.setViewport({ width: 1440, height: 1100 });
const res = await page.goto("http://localhost:5173/gallery", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 800));
const gallery = await page.evaluate(() => ({
  cards: document.querySelectorAll(".gallery-card").length,
  missing: document.querySelectorAll(".gallery-card--missing").length,
  titles: [...document.querySelectorAll(".gallery-card__title")].slice(0, 3).map((e) => e.textContent.trim()),
  loaded: [...document.querySelectorAll(".gallery-card img")].filter((i) => i.naturalWidth > 0).length,
  panels: [...document.querySelectorAll(".gallery-state h2")].map((h) => h.textContent.trim()),
}));
await page.screenshot({ path: "shot-site-gallery.png" });
const home = await page.goto("http://localhost:5173/", { waitUntil: "networkidle0" });
console.log(JSON.stringify({ status: res.status(), homeStatus: home.status(), ...gallery, errors }, null, 1));
await browser.close();
