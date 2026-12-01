"use strict";

const fs = require("node:fs");
const path = require("node:path");

const projectDirectory = __dirname;
const outputDirectory = path.join(projectDirectory, "dist");
const publicFiles = ["index.html", "styles.css", "app.js"];

fs.mkdirSync(outputDirectory, { recursive: true });

publicFiles.forEach((fileName) => {
  const source = path.join(projectDirectory, fileName);
  if (!fs.existsSync(source)) {
    throw new Error(`Required static file is missing: ${fileName}`);
  }
  fs.copyFileSync(source, path.join(outputDirectory, fileName));
});

console.log(`Built static site in ${path.relative(projectDirectory, outputDirectory)}.`);
