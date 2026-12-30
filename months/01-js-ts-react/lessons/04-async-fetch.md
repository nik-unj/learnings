# Lesson 4 — Promises, async/await, and fetch

**Session:** Day 4 · about 1.5 hours · write the code yourself

## What to do

1. Run the tests:
   ```
   cd months/01-js-ts-react/exercises
   npm run test:watch
   ```
2. Read this lesson.
3. Fill in `exercises/js/04-async/async.js` until every test passes.
4. Optional: run the live script (needs internet):
   ```
   node js/04-async/fetch-users.js
   ```
5. Commit and push.

---

## Why async exists

Some work takes time: waiting for a timer, or waiting for a server. JavaScript does not freeze the whole program while it waits. It continues, and comes back when the result is ready.

That "come back later" value is a **Promise**.

```js
const promise = fetch("https://example.com");
// promise is not the data yet. It is a promise of data.
```

A promise is in one of three states: pending, fulfilled, or rejected.

## `.then` and `.catch`

```js
fetch("https://example.com")
  .then((response) => response.text())
  .then((text) => console.log(text))
  .catch((error) => console.log(error));
```

You can write code this way, but `async`/`await` is easier to read.

## `async` / `await`

`await` pauses inside an `async` function until the promise finishes.

```js
async function loadPage() {
  const response = await fetch("https://example.com");
  const text = await response.text();
  return text;
}
```

An `async` function always returns a promise.

Dart comparison:

| Dart | JavaScript |
|---|---|
| `Future<T>` | `Promise<T>` |
| `async` / `await` | `async` / `await` |
| `try` / `catch` | `try` / `catch` |

## `fetch`

`fetch` returns a response, not the JSON itself.

```js
const response = await fetch(url);

if (!response.ok) {
  throw new Error(`Request failed: ${response.status}`);
}

const data = await response.json();
```

`response.ok` is false for status codes like 404 or 500. `fetch` does **not** throw for those. You have to check.

## Errors

```js
async function loadUser() {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed");
    return await response.json();
  } catch (error) {
    console.log(error.message);
    return null;
  }
}
```

## The event loop, in one paragraph

JavaScript runs your code first. When that finishes, it runs finished promises (`.then`, code after `await`). Timers like `setTimeout` wait until their time is up. You do not need to memorise the internals today. Just remember: `await` waits for the promise, then continues on the next line.

## You're done when

- `npm test` is all green
- You can explain why `fetch` needs `response.json()` and why you check `response.ok`
