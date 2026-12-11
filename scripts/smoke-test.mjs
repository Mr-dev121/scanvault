import fs from "node:fs";
import puppeteer from "puppeteer-core";

const BASE_URL = process.env.SMOKE_BASE_URL || "http://localhost:5173";
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const routes = [
  "/",
  "/features",
  "/modules",
  "/about",
  "/features/mobile-app",
  "/modules/user",
  "/modules/manager",
  "/features/admin-dashboard",
  "/modules/admin",
  "/gallery",
  "/faq",
  "/contact",
  "/missing-page",
];

const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 820, height: 1180 },
  { name: "desktop", width: 1440, height: 900 },
];

const browser = await puppeteer.launch({
  executablePath: CHROME_CANDIDATES.find((path) => fs.existsSync(path)),
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

let failures = 0;

for (const viewport of viewports) {
  const page = await browser.newPage();
  await page.setCacheEnabled(false);
  await page.setViewport({ width: viewport.width, height: viewport.height });

  for (const route of routes) {
    const errors = [];
    const onConsole = (message) => {
      if (message.type() === "error") errors.push(message.text());
    };
    const onPageError = (error) => errors.push(error.message);

    page.on("console", onConsole);
    page.on("pageerror", onPageError);

    const response = await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle2" });
    await new Promise((resolve) => setTimeout(resolve, 250));

    const status = response ? response.status() : 0;
    const report = await page.evaluate(() => {
      const heading = document.querySelector("h1");
      const brokenImages = [...document.images]
        .filter((image) => image.complete && image.naturalWidth === 0)
        .map((image) => image.getAttribute("src"));
      return {
        heading: heading ? heading.textContent.trim().slice(0, 70) : "(no h1)",
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        brokenImages,
        title: document.title,
      };
    });

    const problems = [];
    if (status !== 200 && status !== 304) problems.push(`status ${status}`);
    if (errors.length) problems.push(`console: ${errors.join(" | ")}`);
    if (report.overflow > 1) problems.push(`horizontal overflow ${report.overflow}px`);
    if (report.brokenImages.length) problems.push(`broken images: ${report.brokenImages.join(", ")}`);

    if (problems.length) {
      failures += 1;
      console.log(`FAIL [${viewport.name}] ${route} → ${problems.join("; ")}`);
    } else {
      console.log(`PASS [${viewport.name}] ${route} → ${report.heading}`);
    }

    page.off("console", onConsole);
    page.off("pageerror", onPageError);
  }

  await page.close();
}

await browser.close();

if (failures > 0) {
  console.error(`\n${failures} check(s) failed.`);
  process.exit(1);
}

console.log("\nAll route, console, image and overflow checks passed.");
