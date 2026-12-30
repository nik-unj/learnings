// Lesson 4 exercises. Replace each `throw` with your implementation.
// Run `npm test` from months/01-js-ts-react/exercises.
// Write these yourself.

/**
 * Return a promise that resolves with `value` after `ms` milliseconds.
 * Use setTimeout.
 */
export function wait(ms, value) {
  throw new Error("TODO: wait");
}

/**
 * Fetch `url` and return the parsed JSON.
 * If the response is not ok, throw an Error with message "Request failed: <status>".
 */
export async function loadJson(url) {
  throw new Error("TODO: loadJson");
}

/**
 * users is an array of { name }.
 * Return an array of names.
 */
export function namesFromUsers(users) {
  throw new Error("TODO: namesFromUsers");
}

/**
 * Fetch https://jsonplaceholder.typicode.com/users
 * and return the list of user names.
 * Use loadJson and namesFromUsers.
 */
export async function loadUserNames() {
  throw new Error("TODO: loadUserNames");
}

/**
 * Call loadJson(url).
 * If it succeeds, return the data.
 * If it throws, return null.
 */
export async function loadJsonOrNull(url) {
  throw new Error("TODO: loadJsonOrNull");
}
