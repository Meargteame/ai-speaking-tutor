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

/* ---------- Japanese ---------- */
import { compactJa, kanaToRomaji, romajiToKana, spokenText } from "@/lib/textNorm";
import { fitsPattern, heardAny, scoreSpeech } from "@/lib/speechMatch";

test("kana reads as Hepburn romaji: small tsu, ん, long vowels, ー, combinations", () => {
  assert.equal(kanaToRomaji("がっこう"), "gakkou");
  assert.equal(kanaToRomaji("コーヒー"), "koohii");
  assert.equal(kanaToRomaji("ちょっと"), "chotto");
  assert.equal(kanaToRomaji("ざっし"), "zasshi");
  assert.equal(kanaToRomaji("まっちゃ"), "matcha");
  assert.equal(kanaToRomaji("しんあい"), "shin'ai");
  assert.equal(kanaToRomaji("ぎゅうにゅう"), "gyuunyuu");
  assert.equal(kanaToRomaji("ファイル"), "fairu");
});

test("norm meets hiragana, katakana, kanji words and house romaji on one form", () => {
  const forms = ["Tōkyō", "toukyou", "とうきょう", "トウキョウ", "東京"];
  for (const f of forms) assert.equal(norm(f), "toukyou", f);
  assert.equal(compactJa(norm("Ohayō gozaimasu.")), compactJa(norm("おはようございます。")));
  assert.equal(norm("コーヒー"), "koohii");
});

test("norm leaves other languages alone", () => {
  assert.equal(norm("Où est la gare ?"), "ou est la gare");
  assert.equal(norm("Ich möchte ein Brot"), "ich mochte ein brot");
  assert.equal(norm("¿Cómo te llamas?"), "como te llamas");
});

test("romaji turns back into kana for the voice, and only for Japanese courses", () => {
  assert.equal(romajiToKana("Watashi wa Yui desu."), "わたしわゆいです。");
  assert.equal(romajiToKana("Gakkō e ikimasu"), "がっこうえいきます");
  assert.equal(romajiToKana("Kippu o kudasai"), "きっぷおください");
  assert.equal(romajiToKana("Hon'ya"), "ほんや");
  assert.equal(spokenText("Konnichiwa", "ja-JP"), "こんにちわ");
  assert.equal(spokenText("Bonjour", "fr-FR"), "Bonjour");
});

test("kana heard with no spaces still scores and matches whole answers", () => {
  const s = scoreSpeech("Watashi wa Yui desu", ["わたしはゆいです"]);
  assert.equal(s.score, 100);
  assert.deepEqual(s.words.map((w) => w.heard), [true, true, true, true]);
  assert.equal(scoreSpeech("Watashi wa Yui desu", ["わたしはゆいです"]).score, scoreSpeech("Watashi wa Yui desu", ["私は学生です"]).score + 25);
  assert.ok(scoreSpeech("Watashi wa Yui desu", ["わたしはひろです"]).score < 100);
  assert.ok(fitsPattern(["わたしはイギリスからきました"], ["igirisu kara kimashita"]));
  assert.ok(fitsPattern(["わたしはたろうです"], ["watashi wa _ desu"]));
  assert.ok(!fitsPattern(["わたしです"], ["watashi wa _ desu"]));
  assert.ok(fitsPattern(["watashi wa Yui desu"], ["watashi wa _ desu"]));
  assert.ok(heardAny(["おねがいします"], ["onegaishimasu"]));
  assert.ok(!heardAny(["ありがとう"], ["onegaishimasu"]));
  assert.equal(compactJa("watashi wa yui desu"), "watashihayuidesu");
});
