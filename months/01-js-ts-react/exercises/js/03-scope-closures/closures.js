// Lesson 3 exercises. Replace each `throw` with your implementation.
// Run `npm test` from months/01-js-ts-react/exercises.
// Write these yourself.

/**
 * Return a function that adds `step` to a private count and returns the new count.
 * Each counter starts at 0 and keeps its own count.
 *
 * const counter = makeCounter(2);
 * counter() → 2
 * counter() → 4
 */
export function makeCounter(step) {
  let count = 0
  return function () {
    count += step
    return count
  }
}

/**
 * Return a function that calls `fn` only the first time.
 * Later calls return the first result and do not call `fn` again.
 *
 * const start = once(() => "ready");
 * start() → "ready"
 * start() → "ready"  (fn is not called again)
 */
export function once(fn) {
  let called = false;
  let result;

  return function () {
    if (!called) {
      called = true;
      result = fn();
    }
    return result;
  };
}

/**
 * Return an object with a `name` and a `greet` method.
 * greet() must use `this.name` and return "Hi, <name>".
 *
 * createUser("Nikunj").greet() → "Hi, Nikunj"
 */
export function createUser(name) {
  return {
    name: name,
    greet() {
      return `Hi, ${this.name}`
    }
  }
}

/**
 * Import `double` and `PI` from ./math.js.
 * Return double(PI).
 */
import { double, PI } from './math.js';
export function doubledPi() {
  return double(PI)
}

/**
 * `secret` must stay private inside this function.
 * Return an object with:
 *   get()  → the current secret
 *   set(value) → stores a new secret
 *
 * const box = createSecretBox("abc");
 * box.get() → "abc"
 * box.set("xyz")
 * box.get() → "xyz"
 */
export function createSecretBox(initial) {
  let secret = initial

  return {
    get() {
      return secret
    },
    set(value) {
      secret = value
    }
  }
}
