import { test } from "node:test";
import assert from "node:assert/strict";
import { fallbackVerdict, instantVerdict } from "../src/lib/engine/speakCheck";

test("clear cases are decided without AI", () => {
  assert.equal(instantVerdict({ mode: "answer", question: "¿De dónde eres?", accept: ["soy de _"], heard: "  " })?.ok, false);
  assert.equal(instantVerdict({ mode: "repeat", target: "Perdone, ¿dónde está el hotel?", heard: "perdone donde esta el hotel" })?.ok, true);
});

test("everything else goes to the judge", () => {
  assert.equal(instantVerdict({ mode: "repeat", target: "Perdone, ¿dónde está el hotel?", heard: "perdone donde esta el hospital" }), null);
  assert.equal(instantVerdict({ mode: "answer", question: "¿De dónde eres?", accept: ["soy de _"], heard: "Soy de Etiopía" }), null);
});

test("without the judge, the old rules decide", () => {
  assert.equal(fallbackVerdict({ mode: "answer", question: "¿De dónde eres?", accept: ["soy de _"], heard: "Soy de Etiopía" }).ok, true);
  assert.equal(fallbackVerdict({ mode: "answer", question: "¿De dónde eres?", accept: ["soy de _"], heard: "Soy de" }).ok, false);
  assert.equal(fallbackVerdict({ mode: "repeat", target: "uno dos tres cuatro cinco", heard: "uno dos tres cuatro" }).by, "pattern");
});
