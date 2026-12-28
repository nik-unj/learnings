import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  fullName,
  toCelsius,
  intDivide,
  displayName,
  countTruthy,
  parseAge,
  createGreeting,
} from "./basics.js";

describe("fullName", () => {
  it("joins first and last", () => assert.equal(fullName("Nikunj", "A"), "Nikunj A"));
  it("trims whitespace", () => assert.equal(fullName("  Nikunj ", " A "), "Nikunj A"));
  it("handles a missing last name", () => assert.equal(fullName("Nikunj"), "Nikunj"));
  it("handles an empty last name", () => assert.equal(fullName("Nikunj", ""), "Nikunj"));
});

describe("toCelsius", () => {
  it("boiling point", () => assert.equal(toCelsius(212), 100));
  it("freezing point", () => assert.equal(toCelsius(32), 0));
  it("body temperature", () => assert.equal(toCelsius(98.6), 37));
  it("rounds to 1 decimal", () => assert.equal(toCelsius(0), -17.8));
  it("-40 is the same in both", () => assert.equal(toCelsius(-40), -40));
});

describe("intDivide", () => {
  it("drops the fraction", () => assert.equal(intDivide(7, 2), 3));
  it("truncates toward zero for negatives", () => assert.equal(intDivide(-7, 2), -3));
  it("exact division", () => assert.equal(intDivide(6, 3), 2));
  it("returns null for division by zero", () => assert.equal(intDivide(5, 0), null));
});

describe("displayName", () => {
  it("prefers the nickname", () =>
    assert.equal(displayName({ name: "Nikunj", profile: { nickname: "Nik" } }), "Nik"));
  it("falls back to name when there's no profile", () =>
    assert.equal(displayName({ name: "Nikunj" }), "Nikunj"));
  it("keeps an empty-string nickname", () =>
    assert.equal(displayName({ name: "Nikunj", profile: { nickname: "" } }), ""));
  it("handles a null user", () => assert.equal(displayName(null), "Anonymous"));
  it("handles an undefined user", () => assert.equal(displayName(undefined), "Anonymous"));
  it("handles an empty user", () => assert.equal(displayName({}), "Anonymous"));
});

describe("countTruthy", () => {
  it("counts only truthy values", () =>
    assert.equal(countTruthy([0, "", null, undefined, NaN, false, "0", [], {}, -1]), 4));
  it("empty array", () => assert.equal(countTruthy([]), 0));
});

describe("parseAge", () => {
  it("parses a number", () => assert.equal(parseAge("42"), 42));
  it("trims whitespace", () => assert.equal(parseAge(" 7 "), 7));
  it("accepts zero", () => assert.equal(parseAge("0"), 0));
  it("rejects empty input", () => assert.equal(parseAge(""), null));
  it("rejects whitespace-only input", () => assert.equal(parseAge("   "), null));
  it("rejects text", () => assert.equal(parseAge("abc"), null));
  it("rejects decimals", () => assert.equal(parseAge("12.5"), null));
  it("rejects negatives", () => assert.equal(parseAge("-3"), null));
  it("rejects values over 150", () => assert.equal(parseAge("200"), null));
});

describe("createGreeting", () => {
  it("uses defaults for missing options", () =>
    assert.equal(createGreeting({ name: "Nikunj" }), "Hello, Nikunj!"));
  it("uses all provided options", () =>
    assert.equal(
      createGreeting({ name: "Asha", greeting: "Namaste", punctuation: "." }),
      "Namaste, Asha.",
    ));
  it("works with an empty object", () => assert.equal(createGreeting({}), "Hello, friend!"));
  it("works with no argument", () => assert.equal(createGreeting(), "Hello, friend!"));
});
