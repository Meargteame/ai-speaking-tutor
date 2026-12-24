import { test } from "node:test";
import assert from "node:assert/strict";
import { BASE_LANGS, BASE_NAMES, DEFAULT_BASE, isBaseLang, meaningOf } from "@/lib/baseLanguage";

test("every base language has a name, and the default is one of them", () => {
  for (const b of BASE_LANGS) assert.ok(BASE_NAMES[b].name && BASE_NAMES[b].own);
  assert.ok(isBaseLang(DEFAULT_BASE));
  assert.ok(!isBaseLang("en") && !isBaseLang("ja") && !isBaseLang(null));
});

test("a meaning falls back to the phrase's own `en` text", () => {
  const p = { es: "Hello", en: "a greeting", tr: { es: "un saludo" } };
  assert.equal(meaningOf(p, "es"), "un saludo");
  assert.equal(meaningOf(p, "fr"), "a greeting");
  assert.equal(meaningOf(p, null), "a greeting");
  assert.equal(meaningOf({ es: "Hola", en: "Hello" }, "es"), "Hello");
});
