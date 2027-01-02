// Run: node tests/assets.test.js
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const name of ["shared.css", "app.css", "handwriting.js", "app.js"]) {
  assert.ok(fs.existsSync(path.join(root, name)), name + " missing");
  assert.ok(html.includes("./" + name), name + " not loaded");
}
assert.ok(html.indexOf("./shared.css") < html.indexOf("./app.css"), "CSS order");
console.log("asset tests passed");
