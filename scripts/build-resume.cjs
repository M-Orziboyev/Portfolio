// Renders resume/resume.html to public/resume.pdf (A4).
// Needs Playwright with Chromium (e.g. `npm i -g playwright && npx playwright install chromium`).
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

(async () => {
  const root = path.join(__dirname, "..");
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(pathToFileURL(path.join(root, "resume/resume.html")).href, { waitUntil: "networkidle" });
  await page.pdf({ path: path.join(root, "public/resume.pdf"), format: "A4", printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log("public/resume.pdf updated");
})();
