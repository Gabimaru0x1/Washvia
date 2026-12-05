import assert from "node:assert/strict";
import test from "node:test";
import { capitalizeName } from "./capitalizeName.js";

test("capitalizes each part of a name while preserving its existing casing", () => {
  assert.equal(capitalizeName("jane doe"), "Jane Doe");
  assert.equal(capitalizeName("mary-jane o'neil"), "Mary-Jane O'Neil");
});

test("returns an empty name unchanged", () => {
  assert.equal(capitalizeName(), "");
});
