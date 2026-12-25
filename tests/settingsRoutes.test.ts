import { test } from "node:test";
import assert from "node:assert/strict";
import { routeForHash, sectionOfPath, SETTINGS_SECTIONS } from "../src/lib/settingsRoutes";

test("old hashes map to their new pages", () => {
  for (const s of SETTINGS_SECTIONS) assert.equal(routeForHash(`#${s.id}`), `/settings/${s.id}`);
  assert.equal(routeForHash("#Reminders"), "/settings/reminders");
});

test("unknown or empty hashes map to nothing", () => {
  assert.equal(routeForHash(""), null);
  assert.equal(routeForHash("#"), null);
  assert.equal(routeForHash("#nope"), null);
});

test("sectionOfPath finds the section", () => {
  assert.equal(sectionOfPath("/settings/sound"), "sound");
  assert.equal(sectionOfPath("/settings/sound/"), "sound");
  assert.equal(sectionOfPath("/settings"), null);
  assert.equal(sectionOfPath("/settings/other"), null);
  assert.equal(sectionOfPath(null), null);
});
