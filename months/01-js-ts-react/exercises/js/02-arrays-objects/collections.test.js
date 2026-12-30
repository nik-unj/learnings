import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  activeNames,
  birthday,
  doubleAll,
  evens,
  firstAndLast,
  sum,
  wordCount,
} from "./collections.js";

describe("doubleAll", () => {
  it("doubles every price", () => assert.deepEqual(doubleAll([10, 20]), [20, 40]));
  it("handles an empty array", () => assert.deepEqual(doubleAll([]), []));
  it("does not change the original", () => {
    const prices = [5];
    doubleAll(prices);
    assert.deepEqual(prices, [5]);
  });
});

describe("evens", () => {
  it("keeps even numbers", () => assert.deepEqual(evens([1, 2, 3, 4]), [2, 4]));
  it("keeps zero", () => assert.deepEqual(evens([0, 1]), [0]));
  it("handles an empty array", () => assert.deepEqual(evens([]), []));
});

describe("sum", () => {
  it("adds the numbers", () => assert.equal(sum([1, 2, 3]), 6));
  it("empty array is 0", () => assert.equal(sum([]), 0));
  it("handles negatives", () => assert.equal(sum([-2, 5]), 3));
});

describe("activeNames", () => {
  it("returns active names", () =>
    assert.deepEqual(
      activeNames([
        { name: "Asha", active: true },
        { name: "Ravi", active: false },
        { name: "Meera", active: true },
      ]),
      ["Asha", "Meera"],
    ));
  it("returns an empty array when nobody is active", () =>
    assert.deepEqual(activeNames([{ name: "Ravi", active: false }]), []));
});

describe("birthday", () => {
  it("increases age by 1", () =>
    assert.deepEqual(birthday({ name: "Nikunj", age: 25 }), { name: "Nikunj", age: 26 }));
  it("does not change the original", () => {
    const user = { name: "Nikunj", age: 25 };
    birthday(user);
    assert.deepEqual(user, { name: "Nikunj", age: 25 });
  });
});

describe("firstAndLast", () => {
  it("returns first and last", () => assert.deepEqual(firstAndLast([10, 20, 30]), [10, 30]));
  it("one item is both first and last", () => assert.deepEqual(firstAndLast([7]), [7, 7]));
  it("empty array", () => assert.deepEqual(firstAndLast([]), [undefined, undefined]));
});

describe("wordCount", () => {
  it("counts words", () => assert.deepEqual(wordCount(["a", "b", "a"]), { a: 2, b: 1 }));
  it("empty array", () => assert.deepEqual(wordCount([]), {}));
});
