// Renders tools/share/og.html into public/og.png and public/apple-touch-icon.png.
// Needs Google Chrome and puppeteer-core (npm i --no-save puppeteer-core).
const path = require("path");
const puppeteer = require("puppeteer-core");
const root = path.resolve(__dirname, "../..");
(async () => {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME || "/usr/bin/google-chrome",
    headless: "new",
    args: ["--allow-file-access-from-files"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 900 });
  await page.goto("file://" + path.join(__dirname, "og.html"), { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await (await page.$("#og")).screenshot({ path: path.join(root, "public/og.png") });
  await (await page.$("#icon")).screenshot({ path: path.join(root, "public/apple-touch-icon.png") });
  await browser.close();
  console.log("wrote public/og.png and public/apple-touch-icon.png");
})();
