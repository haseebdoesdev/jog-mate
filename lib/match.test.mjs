import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { AREAS, PACES, TIMES, formatPace, rank, score } from "./match.ts";

const joggers = JSON.parse(readFileSync(new URL("../data/joggers.json", import.meta.url), "utf8"));
const me = { area: "City Park", time: "Early morning", pace: 360 };

test("ranks the closest jogger first", () => {
  const results = rank(me, joggers);
  assert.equal(results[0].name, "Ayesha");
  assert.equal(results[0].match, 100);
  assert.ok(results.every((r, i) => i === 0 || results[i - 1].match >= r.match));
});

test("a large pace gap never scores below zero", () => {
  assert.equal(score(me, { area: "Old Town", time: "Evening", pace: 480 }), 0);
});

test("formats pace as minutes and seconds", () => {
  assert.equal(formatPace(300), "5:00");
  assert.equal(formatPace(330), "5:30");
});

test("every jogger can be found with the filters", () => {
  for (const j of joggers) assert.ok(AREAS.includes(j.area) && TIMES.includes(j.time) && PACES.includes(j.pace), j.id);
  assert.equal(new Set(joggers.map((j) => j.id)).size, joggers.length);
});
