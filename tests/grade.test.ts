import { test } from "node:test";
import assert from "node:assert/strict";
import { loose, unfinished } from "../src/lib/engine/grade";

test("quotes match what was said, ignoring accents, case and punctuation", () => {
  const heard = loose("¡Hola! Me llamo Ana y soy de Canadá.");
  assert.ok(heard.includes(loose("Soy de Canada")));
  assert.ok(heard.includes(loose("me llamo Ana")));
  assert.ok(!heard.includes(loose("Me llamo Sam")));
  assert.equal(loose("¿Cómo   estás?"), "como estas");
  assert.equal(loose("Mañana"), "manana");
});

test("quotes that stop before the information are unfinished", () => {
  assert.ok(unfinished("Soy de"));
  assert.ok(unfinished("Me llamo..."));
  assert.ok(unfinished("Quiero un"));
  assert.ok(!unfinished("Soy de Canadá"));
  assert.ok(!unfinished("Me llamo Ana"));
  assert.ok(!unfinished("¿Cómo estás?"));
  assert.ok(!unfinished("Un café, por favor"));
  assert.ok(!unfinished("Para llevar"));
});
