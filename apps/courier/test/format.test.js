import assert from "node:assert/strict";
import test from "node:test";
import { formatDuration } from "../src/lib/format.ts";

test("formats a zero-minute duration", () => {
  assert.equal(formatDuration(0), "0 min");
});
