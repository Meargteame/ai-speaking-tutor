import { test } from "node:test";
import assert from "node:assert/strict";
import { fingerprint, shape, stripQuery } from "../src/lib/errorLog";

test("the same bug with different ids or values groups together", () => {
  const a = fingerprint({ kind: "server", where: "/api/talk", message: `Cannot read "es" of user 4f9a2c81d0 at 12` });
  const b = fingerprint({ kind: "server", where: "/api/talk", message: `Cannot read "fr" of user 99ab31ffee at 7` });
  assert.equal(a, b);
  assert.notEqual(a, fingerprint({ kind: "server", where: "/api/translate", message: `Cannot read "es" of user 4f9a2c81d0 at 12` }));
  assert.equal(shape("boom\nsecond line"), "boom");
});

test("query strings never get stored", () => {
  assert.equal(stripQuery("/sign-in?email=a@b.c#x"), "/sign-in");
  assert.equal(stripQuery("/course"), "/course");
});
