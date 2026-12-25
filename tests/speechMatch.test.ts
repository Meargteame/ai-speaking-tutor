import { test } from "node:test";
import assert from "node:assert/strict";
import { scoreSpeech } from "../src/lib/speechMatch";
import { instantVerdict } from "../src/lib/engine/speakCheck";

const score = (target: string, ...heard: string[]) => scoreSpeech(target, heard).score;
const missed = (target: string, heard: string) => scoreSpeech(target, [heard]).words.filter((w) => !w.heard).map((w) => w.word);

test("a phrase said perfectly scores 100, however it is spelled", () => {
  for (const [target, heard] of [
    ["Perdone, ¿dónde está el hotel?", "perdone donde esta el hotel"],
    ["C'est mon frère.", "C’est mon frère"],
    ["J'habite à Lyon.", "j habite à lyon"],
    ["Qu'est-ce que c'est ?", "Qu'est-ce que c'est?"],
    ["Comment ça va aujourd'hui ?", "comment ça va aujourd'hui"],
    ["Il est peut-être là !", "il est peut être là"],
    ["Ma sœur est médecin.", "ma soeur est médecin"],
    ["un / une", "un une"],
  ]) assert.equal(score(target, heard), 100, target);
});

test("a word with an apostrophe or hyphen counts only when all of it was heard", () => {
  assert.deepEqual(missed("C'est mon frère", "est mon frère"), ["C'est"]);
  assert.deepEqual(missed("J'habite ici", "je habite ici"), ["J'habite"]);
  assert.deepEqual(missed("Est-ce que tu viens ?", "est que tu viens"), ["Est-ce"]);
  assert.equal(score("C'est mon frère", "est mon frère"), 67);
});

test("missing and wrong words still cost points", () => {
  assert.equal(score("uno dos tres cuatro", "uno dos tres"), 75);
  assert.deepEqual(missed("Me gusta el café", "me gusta el té"), ["café"]);
  assert.equal(score("uno dos", "dos uno"), 50);
  assert.equal(score("Hola", ""), 0);
  assert.equal(score("?", "hola"), 0);
});

test("the best guess counts", () => {
  assert.equal(score("L'été est chaud", "les thés chauds", "l'été est chaud"), 100);
});

test("a perfect French phrase passes without asking the AI judge", () => {
  assert.equal(instantVerdict({ mode: "repeat", target: "Je m'appelle Anne, et toi ?", heard: "Je m'appelle Anne et toi" })?.ok, true);
});
