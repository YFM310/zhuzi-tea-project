const fs = require("fs");
const path = require("path");

const baseDir = path.resolve("public/assets/philosophers/animations");
const folders = ["kongzi", "hanfeizi", "laozi", "mengzi"];
const files = ["idle.gif", "reaction.gif", "selected.gif", "speaking.gif"];

const gifBase64 = Buffer.from(
  "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==",
  "base64"
);

for (const folder of folders) {
  const folderPath = path.join(baseDir, folder);
  fs.mkdirSync(folderPath, { recursive: true });

  for (const file of files) {
    const filePath = path.join(folderPath, file);
    fs.writeFileSync(filePath, gifBase64);
  }
}

console.log("placeholder gifs created");