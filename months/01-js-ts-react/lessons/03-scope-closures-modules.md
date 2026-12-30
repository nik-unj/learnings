# Lesson 3 — Scope, closures, `this`, and modules

**Session:** Day 3 · about 1.5 hours · write the code yourself

## What to do

1. Run the tests:
   ```
   cd months/01-js-ts-react/exercises
   npm run test:watch
   ```
2. Read this lesson.
3. Fill in `exercises/js/03-scope-closures/closures.js` until every test passes.
4. Commit and push.

---

## Scope

Scope means "where a variable can be used".

`let` and `const` only exist inside the `{ }` block where they were created.

```js
if (true) {
  const message = "hi";
}
console.log(message); // error: message is not defined
```

A function can use variables from outside itself:

```js
const prefix = "Hello";

function greet(name) {
  return `${prefix}, ${name}`;
}
```

Dart works the same way here.

## Closures

A closure is a function that remembers variables from the place it was created, even after that outer function has finished.

```js
function makeCounter() {
  let count = 0;
  return function () {
    count += 1;
    return count;
  };
}

const counter = makeCounter();
counter(); // 1
counter(); // 2
```

`count` is private. Code outside `makeCounter` cannot touch it. Each call to `makeCounter()` gets its own `count`.

This is the same idea as a Dart closure.

## `this`

`this` is the object a method was called on.

```js
const user = {
  name: "Nikunj",
  greet() {
    return `Hi, ${this.name}`;
  },
};

user.greet(); // "Hi, Nikunj"
```

The trap: if you pull the method off the object, `this` is lost.

```js
const greet = user.greet;
greet(); // this is undefined, so this.name crashes
```

Arrow functions do not have their own `this`. They use `this` from the surrounding code. That is why React code often uses arrows.

For today's exercises, call methods on the object (`user.greet()`), and use arrow functions when you need to keep the outer `this`.

## Modules

A module is a file that shares code with `export` and `import`.

```js
// math.js
export function double(n) {
  return n * 2;
}

// app.js
import { double } from "./math.js";
double(4); // 8
```

You have already been using this: each exercise file `export`s functions, and the test file `import`s them.

The path needs `./` and the `.js` extension.

## You're done when

- `npm test` is all green
- You can explain what a closure remembers
