import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  makeCounter,
  once,
  createUser,
  doubledPi,
  createSecretBox,
} from "./closures.js";

describe("makeCounter", () => {
  it("counts up by the step", () => {
    const counter = makeCounter(2);
    assert.equal(counter(), 2);
    assert.equal(counter(), 4);
  });
  it("keeps separate counts", () => {
    const a = makeCounter(1);
    const b = makeCounter(10);
    assert.equal(a(), 1);
    assert.equal(b(), 10);
    assert.equal(a(), 2);
  });
});

describe("once", () => {
  it("calls fn only the first time", () => {
    let calls = 0;
    const start = once(() => {
      calls += 1;
      return "ready";
    });
    assert.equal(start(), "ready");
    assert.equal(start(), "ready");
    assert.equal(calls, 1);
  });
});

describe("createUser", () => {
  it("greets using this.name", () => {
    const user = createUser("Nikunj");
    assert.equal(user.greet(), "Hi, Nikunj");
  });
});

describe("doubledPi", () => {
  it("uses the math module", () => {
    assert.equal(doubledPi(), 6.28);
  });
});

describe("createSecretBox", () => {
  it("gets and sets the secret", () => {
    const box = createSecretBox("abc");
    assert.equal(box.get(), "abc");
    box.set("xyz");
    assert.equal(box.get(), "xyz");
  });
  it("does not expose the secret as a property", () => {
    const box = createSecretBox("abc");
    assert.equal(box.secret, undefined);
  });
  it("keeps boxes separate", () => {
    const a = createSecretBox("one");
    const b = createSecretBox("two");
    a.set("changed");
    assert.equal(b.get(), "two");
  });
});
