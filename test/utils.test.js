// Run with: npm test   (uses the test runner built into Node.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { APP_VERSION, getGreeting } from "../site/utils.js";

test("greets the user by name", () => {
  assert.equal(getGreeting("Asha"),
               "Hello, Asha! Welcome to DevOps.");
});

test("uses a default greeting when the name is empty", () => {
  assert.equal(getGreeting(""), "Hello, DevOps!");
});

test("treats a name with only spaces as empty", () => {
  assert.equal(getGreeting("   "), "Hello, DevOps!");
});

test("version looks like x.y.z", () => {
  assert.match(APP_VERSION, /^\d+\.\d+\.\d+$/);
});
