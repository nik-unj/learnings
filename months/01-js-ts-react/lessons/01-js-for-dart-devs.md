# Lesson 1 — JavaScript basics for a Dart developer

**Session:** Week 1, Monday · about 1.5 hours · write the code yourself

## What to do

1. Open a terminal and run:
   ```
   cd months/01-js-ts-react/exercises
   npm run test:watch
   ```
   You will see failing tests. That is expected.
2. Read this lesson.
3. Fill in the 7 functions in `exercises/js/01-basics/basics.js` until every test passes.
4. Commit and push.

Stuck on a test? Read the error, try for a few minutes, then ask. Don't paste a full solution in until you've tried.

---

## The short version

JavaScript looks a lot like Dart. These are the differences that matter today.

### 1. Use `const` and `let`

- `const` is the default. It works like Dart's `final`.
- `let` is for a value you will reassign. It works like Dart's `var`.
- Don't use JavaScript's `var`.

```js
const name = "Nikunj";
let count = 0;
count = 1;
```

### 2. There is only one number type

There is no `int` and `double`. Division always keeps the decimal:

```js
7 / 2              // 3.5
Math.trunc(7 / 2)  // 3   ← same as Dart's 7 ~/ 2
```

Don't use `Math.floor` for this. It is wrong for negative numbers: `Math.floor(-7 / 2)` is `-4`, but Dart's `-7 ~/ 2` is `-3`.

### 3. `null` and `undefined`

- `undefined` means "never set" (a missing argument or property).
- `null` means "empty on purpose".

`?.` and `??` work like they do in Dart:

```js
user?.profile?.nickname ?? "Anonymous"
```

Write `??` in normal code. If you put it inside backticks, it becomes plain text and stops working.

### 4. Truthy and falsy

Dart's `if` only accepts `true` or `false`. JavaScript accepts any value.

These are treated as false: `false`, `0`, `""`, `null`, `undefined`, `NaN`.

Everything else is treated as true, including `"0"`, `[]`, and `{}`.

Because `0` counts as false, `||` and `??` are different:

```js
const count = 0;
count || 10  // 10  — 0 was treated as missing
count ?? 10  // 0   — only replaces null or undefined
```

Use `??` when `0` or `""` is a real value.

### 5. Always use `===`

`==` converts types, so `"5" == 5` is true. `===` does not convert. Use `===`.

### 6. Converting values

```js
"5" + 1         // "51"  (+ joins text)
"5" - 1         // 4     (- converts to a number)
Number("42")    // 42
Number("")      // 0     ← empty text becomes 0, not an error
Number("abc")   // NaN
```

`Number("")` is `0`. If a form field is blank, check for empty text before converting, or a missing age becomes `0`.

To round to 1 decimal place, use a number, not `toFixed` (`toFixed` returns text):

```js
Math.round(3.14159 * 10) / 10  // 3.1
```

### 7. Strings

Use backticks and `${}`:

```js
`Hello, ${name}!`
"  hi  ".trim()  // "hi"
```

Call methods with `()`: `name.trim()` is the result, `name.trim` is the function itself.

### 8. Functions

Arrow functions look like Dart:

```js
const add = (a, b) => a + b;
```

JavaScript has no named parameters. Pass one object and unpack it:

```js
function greet({ name, greeting = "Hello" } = {}) {
  return `${greeting}, ${name}`;
}

greet({ name: "Nikunj" }); // "Hello, Nikunj"
greet();                   // works because of = {}
```

Without `= {}`, calling `greet()` crashes.

A missing argument is `undefined`. `last.trim()` crashes if `last` was not passed. Use `last?.trim()`.

### 9. Loops and comparisons

`for...of` walks the values in an array. `for...in` walks the keys (`"0"`, `"1"`, …), which is usually not what you want.

```js
for (const value of values) {
  // value is the item
}
```

`0 < age > 150` does **not** mean "between 0 and 150". Write two checks:

```js
age < 0 || age > 150
```

Use `||` when any one failure should reject the value. Use `&&` only when every check must pass.

---

## You're done when

- `npm test` shows 34 passing
- You can explain, in your own words, why `0 || 10` is `10` and why `Math.trunc` is used instead of `Math.floor`
