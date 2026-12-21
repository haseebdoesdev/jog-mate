import assert from "node:assert/strict";
import { test } from "node:test";
import { isOrganiser } from "./organiser.ts";
import { Preferences } from "./preferences.ts";
import { LIMIT, allow } from "./rateLimit.ts";

const good = { area: "City Park", time: "Evening", pace: 360 };

test("accepts valid preferences and rejects bad ones", () => {
  assert.ok(Preferences.safeParse(good).success);
  for (const bad of [null, {}, { ...good, area: "Nowhere" }, { ...good, pace: "fast" }, { ...good, pace: 1 }, { ...good, admin: true }])
    assert.equal(Preferences.safeParse(bad).success, false, JSON.stringify(bad));
});

test("blocks an address after the limit, not other addresses, and resets after a minute", () => {
  for (let i = 0; i < LIMIT; i++) assert.ok(allow("a", 100_000));
  assert.equal(allow("a", 100_000), false);
  assert.ok(allow("b", 100_000));
  assert.ok(allow("a", 160_000));
});

test("only the right token is an organiser, and nobody is when none is set", () => {
  assert.ok(isOrganiser("Bearer secret", "secret"));
  for (const header of [null, "", "secret", "Bearer wrong", "Bearer "]) assert.equal(isOrganiser(header, "secret"), false);
  assert.equal(isOrganiser("Bearer undefined", undefined), false);
  assert.equal(isOrganiser("Bearer ", ""), false);
});
