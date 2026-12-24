import { test } from "node:test";
import assert from "node:assert/strict";
import { norm } from "@/lib/textNorm";

test("norm reads German ß as ss, so a speech engine's heissen meets our heißen", () => {
  assert.equal(norm("Ich heiße Anna"), norm("Ich heisse Anna"));
  assert.equal(norm("Straße"), "strasse");
});

test("norm drops umlauts and French ligatures to plain letters", () => {
  assert.equal(norm("Tür"), "tur");
  assert.equal(norm("sœur"), "soeur");
  assert.equal(norm("j'ai"), "j ai");
});
