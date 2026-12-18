import { test } from "node:test";
import assert from "node:assert/strict";
import { cell, toCsv } from "../src/lib/admin/csv";

test("plain values pass through", () => {
  assert.equal(cell("Ana"), "Ana");
  assert.equal(cell(3.5), "3.5");
  assert.equal(cell(null), "");
  assert.equal(cell(true), "true");
});

test("commas, quotes and newlines are quoted", () => {
  assert.equal(cell('a,"b"'), '"a,""b"""');
  assert.equal(cell("x\ny"), '"x\ny"');
});

test("formula-looking text is defused, numbers are not", () => {
  assert.equal(cell("=HYPERLINK(1)"), "'=HYPERLINK(1)");
  assert.equal(cell("@x"), "'@x");
  assert.equal(cell(-4), "-4");
});

test("dates are ISO and the file has a BOM and CRLF", () => {
  const out = toCsv(["when"], [[new Date("2026-01-02T00:00:00Z")]]);
  assert.equal(out, "﻿when\r\n2026-01-02T00:00:00.000Z\r\n");
});
