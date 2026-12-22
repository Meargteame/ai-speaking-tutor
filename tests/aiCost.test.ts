import { test } from "node:test";
import assert from "node:assert/strict";
import { costOf } from "@/lib/aiLog";

test("a call with no cache costs input times price plus output times price", () => {
  // Opus: $4 in, $20 out per million.
  assert.equal(costOf("claude-opus-5-5", 1_000_000, 100_000), 4 + 2);
});

test("a cache read costs a tenth of an input token and a write 1.25 times", () => {
  const read = costOf("claude-opus-5-5", 1_000_000, 0, 1_000_000, 0)!;
  const write = costOf("claude-opus-5-5", 1_000_000, 0, 0, 1_000_000)!;
  assert.ok(Math.abs(read - 0.4) < 1e-9, `read ${read}`);
  assert.ok(Math.abs(write - 5) < 1e-9, `write ${write}`);
});

test("cached tokens are part of the input count, not on top of it", () => {
  // 100k input of which 90k were read from the cache: 10k at full price, 90k at a tenth.
  const c = costOf("claude-opus-5-5", 100_000, 0, 90_000, 0)!;
  assert.ok(Math.abs(c - (10_000 * 4 + 90_000 * 0.4) / 1_000_000) < 1e-9);
});
