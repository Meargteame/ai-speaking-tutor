import { test } from "node:test";
import assert from "node:assert/strict";
import { loose, unfinished } from "../src/lib/engine/grade";
import { getDraftCourse } from "../src/lib/course";

const es = getDraftCourse("es").rules.dangling;
const fr = getDraftCourse("fr").rules.dangling;

test("quotes match what was said, ignoring accents, case and punctuation", () => {
  const heard = loose("¡Hola! Me llamo Ana y soy de Canadá.");
  assert.ok(heard.includes(loose("Soy de Canada")));
  assert.ok(heard.includes(loose("me llamo Ana")));
  assert.ok(!heard.includes(loose("Me llamo Sam")));
  assert.equal(loose("¿Cómo   estás?"), "como estas");
  assert.equal(loose("Mañana"), "manana");
});

test("French quotes match too: apostrophes, ç and œ", () => {
  const heard = loose("Bonjour! Je m'appelle Léa et je viens d'Éthiopie.");
  assert.ok(heard.includes(loose("je m’appelle Léa")));
  assert.ok(heard.includes(loose("Je viens d'Ethiopie")));
  assert.equal(loose("Ça va?"), "ca va");
  assert.equal(loose("un œuf"), "un oeuf");
});

test("quotes that stop before the information are unfinished", () => {
  assert.ok(unfinished("Soy de", es));
  assert.ok(unfinished("Me llamo...", es));
  assert.ok(unfinished("Quiero un", es));
  assert.ok(!unfinished("Soy de Canadá", es));
  assert.ok(!unfinished("Me llamo Ana", es));
  assert.ok(!unfinished("¿Cómo estás?", es));
  assert.ok(!unfinished("Un café, por favor", es));
  assert.ok(!unfinished("Para llevar", es));
});

test("French quotes that stop before the information are unfinished", () => {
  assert.ok(unfinished("Je viens de", fr));
  assert.ok(unfinished("Je viens d'", fr));
  assert.ok(unfinished("Je m'appelle...", fr));
  assert.ok(unfinished("Je voudrais un", fr));
  assert.ok(!unfinished("Je viens du Canada", fr));
  assert.ok(!unfinished("Je m'appelle Léa", fr));
  assert.ok(!unfinished("Un café, s'il vous plaît", fr));
  assert.ok(!unfinished("Ça va?", fr));
});
