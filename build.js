/*
    Render the HTML version of the "README" as an image that is embedded in
    the Markdown README that is shown on GitHub. Doing this because CSS
    is otherwise filtered out by GitHub as a security concern.
*/

import puppeteer, { executablePath } from "puppeteer-core";
import express from "express";
import path from "path";

const server = express();
const hostname = "127.0.0.1";
const port = 8081;

server.use(express.static(path.join(path.dirname(import.meta.url), "src")));

const serverInstance = server.listen(port, () => {
    console.log("Server is running on http://localhost:"+port);
});

const browser = await puppeteer.launch({executablePath: process.env.BROWSER});
const page = await browser.newPage();
await page.goto("http://127.0.0.1:8080/src/", {
  waitUntil: "networkidle2",
});
const fileElement = await page.waitForSelector(".window");
await fileElement.screenshot({
  path: "render.png",
});

await browser.close();
serverInstance.close(() => {
  console.log("Puppetter has closed, shutting down web server");
});