const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const script = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)][0][1];
const ctx = {};
vm.runInNewContext(script.slice(0, script.indexOf("/* 漢字ドリルと同じサイト")), ctx);
vm.runInNewContext(script.slice(script.indexOf("function baseHoles("), script.indexOf("function pickHoles(")), ctx);
vm.runInNewContext(script.slice(script.indexOf("function valid("), script.indexOf("function home()")), ctx);
test("300 unique words all have an eligible hidden character", () => {
  assert.equal(ctx.Q.length, 320);
  assert.equal(new Set(ctx.Q.slice(0, 300).map(q => q.t)).size, 300);
  assert.equal(ctx.Q.filter(q => q.g === 7).length, 20);
  for (const q of ctx.Q) {
    const holes = ctx.holes(q.t);
    assert.ok(holes.length, q.t);
    assert.ok(holes.every(i => ctx.HOLE_KANJI.has(Array.from(q.t)[i])), q.t);
  }
});
test("old sessions with replaced words remain valid for import but cannot resume", () => {
  const i = 119;
  const s = { order: [i], wrong: [], unl: [], hist: [], pos: 0, round: 1, base: 1, hole: { [i]: ctx.holes(ctx.Q[i].t)[0] } };
  assert.equal(ctx.valid(s, true), true);
  assert.equal(ctx.valid(s), false);
  s.rev = 2;
  assert.equal(ctx.valid(s), true);
});
test("old out-of-range holes cannot resume", () => {
  const i = ctx.Q.findIndex(q => ctx.baseHoles(q.t).some(h => !ctx.holes(q.t).includes(h)));
  const h = ctx.baseHoles(ctx.Q[i].t).find(h => !ctx.holes(ctx.Q[i].t).includes(h));
  const s = { order: [i], wrong: [], unl: [], hist: [], pos: 0, round: 1, base: 1, hole: { [i]: h } };
  assert.equal(ctx.valid(s, true), true);
  assert.equal(ctx.valid(s), false);
});

test("worksheet has the photographed fixed blanks", () => {
  const words = ctx.Q.filter(q => q.g === 7);
  assert.equal(words.map(q => Array.from(q.t)[q.fixedHole]).join(""), "代小単材転葉大万束進東付無周機口秋我里業");
});
