// Lesson 1 exercises. Replace each `throw` with your implementation.
// Run `npm test` (or `npm run test:watch`) from months/01-js-ts-react/exercises.
// Learning mode: write these yourself. Use AI only to explain an error, not to solve.

/**
 * Join first and last name with one space, trimming surrounding whitespace.
 * If `last` is missing or empty, return just the first name.
 * fullName("  Nikunj ", " A ") → "Nikunj A"
 */
export function fullName(first, last) {
  throw new Error("TODO: fullName");
}

/**
 * Convert Fahrenheit to Celsius, rounded to 1 decimal place.
 * Formula: (f - 32) * 5 / 9
 * toCelsius(0) → -17.8
 */
export function toCelsius(f) {
  throw new Error("TODO: toCelsius");
}

/**
 * Behave like Dart's `a ~/ b`: integer division that truncates toward zero.
 * Return null when b is 0.
 * intDivide(-7, 2) → -3   (not -4)
 */
export function intDivide(a, b) {
  throw new Error("TODO: intDivide");
}

/**
 * Pick what to show for a user:
 *   1. user.profile.nickname, if it's not null/undefined (an empty string is a deliberate choice, so keep it)
 *   2. otherwise user.name, if it's not null/undefined
 *   3. otherwise "Anonymous"
 * `user` itself may be null or undefined, and `profile` may be missing.
 * Hint: one line with ?. and ??
 */
export function displayName(user) {
  throw new Error("TODO: displayName");
}

/**
 * Return how many values in the array are truthy.
 * countTruthy([0, "0", [], null]) → 2
 */
export function countTruthy(values) {
  throw new Error("TODO: countTruthy");
}

/**
 * Parse an age typed into a form field.
 * Trim the input. Return a whole number from 0 to 150, or null if the input is
 * empty, not a number, not a whole number, or out of range.
 * parseAge(" 42 ") → 42, parseAge("") → null, parseAge("12.5") → null
 * Watch out: Number("") is 0, not NaN.
 */
export function parseAge(input) {
  throw new Error("TODO: parseAge");
}

/**
 * Named parameters with defaults, JavaScript style.
 * Defaults: name = "friend", greeting = "Hello", punctuation = "!"
 * Must also work when called with no argument at all.
 * createGreeting({ name: "Asha", greeting: "Namaste", punctuation: "." }) → "Namaste, Asha."
 */
export function createGreeting(options) {
  throw new Error("TODO: createGreeting");
}
