// Run: node tests/assets.test.js
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

for (const name of ["app.css", "app.js"]) {
  assert.ok(fs.existsSync(path.join(root, name)), name + " missing");
  assert.ok(html.includes("./" + name), name + " not loaded");
}

const sharedCss = html.match(/https:\/\/cdn\.jsdelivr\.net\/gh\/takechoe\/kanji@([^/]+)\/shared\.css/);
const sharedJs = html.match(/https:\/\/cdn\.jsdelivr\.net\/gh\/takechoe\/kanji@([^/]+)\/handwriting\.js/);
assert.ok(sharedCss, "canonical shared CSS not loaded");
assert.ok(sharedJs, "canonical handwriting JS not loaded");
assert.equal(sharedCss[1], sharedJs[1], "shared CSS and JS must use the same pinned commit");
assert.ok(html.indexOf(sharedCss[0]) < html.indexOf("./app.css"), "CSS order");
assert.ok(html.indexOf(sharedJs[0]) < html.indexOf("./app.js"), "script order");
assert.ok(!fs.existsSync(path.join(root, "shared.css")), "shared.css must not be duplicated locally");
assert.ok(!fs.existsSync(path.join(root, "handwriting.js")), "handwriting.js must not be duplicated locally");

console.log("asset tests passed");
