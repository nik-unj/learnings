// Lesson 4 exercises. Replace each `throw` with your implementation.
// Run `npm test` from months/01-js-ts-react/exercises.
// Write these yourself.

/**
 * Return a promise that resolves with `value` after `ms` milliseconds.
 * Use setTimeout.
 */
export function wait(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, ms);
  });
}

/**
 * Fetch `url` and return the parsed JSON.
 * If the response is not ok, throw an Error with message "Request failed: <status>".
 */
export async function loadJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}

/**
 * users is an array of { name }.
 * Return an array of names.
 */
export function namesFromUsers(users) {
  return users.map((user) => user.name);
}

/**
 * Fetch https://jsonplaceholder.typicode.com/users
 * and return the list of user names.
 * Use loadJson and namesFromUsers.
 */
export async function loadUserNames() {
  let response = await loadJson('https://jsonplaceholder.typicode.com/users')
  let names = namesFromUsers(response)
  return names
}

/**
 * Call loadJson(url).
 * If it succeeds, return the data.
 * If it throws, return null.
 */
export async function loadJsonOrNull(url) {
  try {
    return await loadJson(url)
  } catch {
    return null;
  }
}
