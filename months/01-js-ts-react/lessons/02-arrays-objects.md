# Lesson 2 — Arrays and objects

**Session:** Day 2 · about 1.5 hours · write the code yourself

## What to do

1. Run the tests:
   ```
   cd months/01-js-ts-react/exercises
   npm run test:watch
   ```
2. Read this lesson.
3. Fill in the functions in `exercises/js/02-arrays-objects/collections.js` until every test passes.
4. Commit and push.

---

## Arrays

A JavaScript array is like a Dart `List`.

```js
const scores = [10, 20, 30];
scores[0]        // 10
scores.length    // 3
scores.push(40)  // add to the end
```

The three methods you will use constantly:

| Method | What it does | Dart equivalent |
|---|---|---|
| `map` | Change every item, get a new array of the same length | `.map().toList()` |
| `filter` | Keep items that pass a test | `.where().toList()` |
| `reduce` | Combine all items into one value | `.fold()` |

```js
const prices = [10, 20, 30];

prices.map((price) => price * 2)           // [20, 40, 60]
prices.filter((price) => price >= 20)     // [20, 30]
prices.reduce((total, price) => total + price, 0)  // 60
```

`reduce` needs a starting value. The `0` at the end is that start. Without it, an empty array throws.

These methods do **not** change the original array. They return a new one.

## Objects

An object is like a Dart `Map`, but keys are usually written without quotes:

```js
const user = { name: "Nikunj", age: 25 };
user.name        // "Nikunj"
user["name"]     // same thing
user.city        // undefined
```

Useful helpers:

```js
Object.keys(user)     // ["name", "age"]
Object.values(user)   // ["Nikunj", 25]
Object.entries(user)  // [["name", "Nikunj"], ["age", 25]]
```

## Destructuring

Pull values out of an array or object into variables.

```js
const [first, second] = ["a", "b"];
// first is "a", second is "b"

const { name, age } = user;
// name is "Nikunj", age is 25
```

You can rename and set defaults:

```js
const { name: userName, city = "Unknown" } = user;
```

This is also how you write "named parameters", which you saw in Lesson 1.

## Spread and rest

`...` copies or collects values.

**Spread** copies an array or object:

```js
const more = [...scores, 50];           // [10, 20, 30, 40, 50]
const updated = { ...user, age: 26 };   // copy user, then change age
```

The original stays unchanged. This matters in React later: you update state by copying, not by mutating.

**Rest** collects leftover arguments:

```js
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
sum(1, 2, 3)  // 6
```

## A small pattern

Most of today's exercises are: take a list of objects, pick some, change some, then combine them.

```js
const users = [
  { name: "Asha", active: true },
  { name: "Ravi", active: false },
];

users
  .filter((user) => user.active)
  .map((user) => user.name)
// ["Asha"]
```

## You're done when

- `npm test` is all green for this lesson
- You can say what `map`, `filter`, and `reduce` each return
