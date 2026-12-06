import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";

const root = process.cwd();

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const executablePath = chromeCandidates.find((candidate) => fs.existsSync(candidate));

if (!executablePath) {
  console.error("Chrome was not found. Set CHROME_PATH to a Chrome or Chromium executable.");
  process.exit(1);
}

const documents = [
  {
    html: "docs/Scan-Vault-Master-Documentation.html",
    pdf: "docs/Scan-Vault-Master-Documentation.pdf",
    label: "ScanVault — Master Documentation",
  },
  {
    html: "docs/beginner-html-manual.html",
    pdf: "docs/Scan-Vault-HTML-Manual.pdf",
    label: "ScanVault — Beginner HTML Manual",
  },
  {
    html: "docs/Scan-Vault-System-Workflow.html",
    pdf: "docs/Scan-Vault-System-Workflow.pdf",
    label: "ScanVault — System Workflow",
  },
  {
    html: "docs/Dynamic-Website.html",
    pdf: "docs/Scan-Vault-Dynamic-Website.pdf",
    label: "ScanVault — Why This Website Is Dynamic",
  },
  {
    html: "team/nirmal/docs/Nirmal-Module-Manual.html",
    pdf: "team/nirmal/docs/Nirmal-Module-Documentation.pdf",
    label: "Nirmal — ScanVault Module Manual",
  },
  {
    html: "team/abhishek/docs/Abhishek-Module-Manual.html",
    pdf: "team/abhishek/docs/Abhishek-Module-Documentation.pdf",
    label: "Abhishek — ScanVault Module Manual",
  },
  {
    html: "team/dhruv/docs/Dhruv-Module-Manual.html",
    pdf: "team/dhruv/docs/Dhruv-Module-Documentation.pdf",
    label: "Dhruv — ScanVault Module Manual",
  },
];

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--allow-file-access-from-files"],
});

for (const document of documents) {
  const htmlPath = path.join(root, document.html);
  const pdfPath = path.join(root, document.pdf);

  if (!fs.existsSync(htmlPath)) {
    console.error(`Missing HTML source: ${document.html}`);
    process.exitCode = 1;
    continue;
  }

  const page = await browser.newPage();
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle0" });

  await page.evaluate(async () => {
    if (document.fonts?.ready) await document.fonts.ready;
    await Promise.all(
      [...document.images].map((image) =>
        image.complete
          ? null
          : new Promise((resolve) => {
              image.addEventListener("load", resolve, { once: true });
              image.addEventListener("error", resolve, { once: true });
            }),
      ),
    );
  });

  fs.mkdirSync(path.dirname(pdfPath), { recursive: true });

  await page.pdf({
    path: pdfPath,
    format: "A4",
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `
      <div style="width:100%;padding:0 12mm;font-family:Segoe UI,Arial,sans-serif;font-size:8px;color:#64748b;display:flex;justify-content:space-between;align-items:center;">
        <span>${document.label}</span>
        <span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span>
      </div>`,
    margin: { top: "14mm", right: "12mm", bottom: "16mm", left: "12mm" },
  });

  await page.close();

  const header = fs.readFileSync(pdfPath).subarray(0, 5).toString();
  const sizeKb = Math.round(fs.statSync(pdfPath).size / 1024);

  if (header !== "%PDF-" || sizeKb < 10) {
    console.error(`PDF verification failed: ${document.pdf} (${sizeKb} KB)`);
    process.exitCode = 1;
  } else {
    console.log(`Generated ${document.pdf} (${sizeKb} KB, ${header.trim()} header)`);
  }
}

await browser.close();

if (process.exitCode) {
  console.error("\nOne or more documents failed. See the messages above.");
} else {
  console.log(`\nAll ${documents.length} PDFs generated successfully.`);
}
