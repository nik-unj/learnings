# Lesson 1 — JavaScript basics for a Dart developer

**Session:** Week 1, Monday 28 Dec · 1.5 hrs · Learning mode (no AI writing code)

## Session plan

| Time | Do |
|---|---|
| 15 min | Setup (below) |
| 30 min | Read the javascript.info chapters listed below, with this lesson open alongside |
| 40 min | Exercises in `exercises/js/01-basics/`, until `npm test` is all green |
| 5 min | Write `notes/01-js-basics.md` in your own words, then commit and push |

### Setup checklist

- [x] Use your personal email for this repo, so commits count on your personal GitHub: `git config user.email "you@personal.com"` (run inside `Learnings/`, without `--global`)
- [x] Create an empty **public** GitHub repo called `learnings` and push this repo to it (`git remote add origin …` then `git push -u origin main`)
- [ ] Turn off AI autocomplete (Cursor Tab) while working on exercises: click its item in the status bar, or use Cursor Settings → Tab
- [ ] In a terminal: `cd months/01-js-ts-react/exercises && npm test`. You should see 34 failing tests across 7 functions. That's expected. Use `npm run test:watch` while you work, so tests re-run on every save.

### Reading (javascript.info, Part 1 → "JavaScript Fundamentals")

Skim the parts you already know from Dart; slow down on anything marked ⚠️ below.

2.4 Variables · 2.5 Data types · 2.7 Type conversions · 2.8 Basic operators · 2.9 Comparisons · 2.11 Logical operators · 2.12 Nullish coalescing `??` · 2.15 Functions · 2.16 Function expressions · 2.17 Arrow functions

---

## Where JavaScript differs from Dart

### 1. Variables: `const` ≈ Dart `final`

| Dart | JavaScript | Notes |
|---|---|---|
| `final x = 1;` | `const x = 1;` | Default choice. The *binding* can't change, but objects and arrays it points to still can |
| `var x = 1;` | `let x = 1;` | Use when you need to reassign |
| `const x = 1;` (compile-time) | — | JS has no compile-time constants |
| — | `var x = 1;` | ⚠️ Legacy. Function-scoped and hoisted. Never use it |

```js
const user = { name: "Nikunj" };
user.name = "Nik";     // allowed: the object is mutable
user = {};             // TypeError: the binding is constant
```

### 2. There's only one number type ⚠️

No `int` / `double`. Everything is a 64-bit float (plus `BigInt` for huge integers).

```js
7 / 2            // 3.5, not 3
Math.trunc(7 / 2)   // 3  ← equivalent to Dart's 7 ~/ 2
Math.floor(-7 / 2)  // -4 ← NOT the same as ~/ for negatives
0.1 + 0.2        // 0.30000000000000004 (same as Dart's double)
Number.isInteger(5.0) // true
```

### 3. Two kinds of "nothing": `null` and `undefined` ⚠️

- `undefined`: a variable or property that was never set, or a missing function argument
- `null`: explicitly "no value"

`?.` and `??` work like Dart's. Use them; they handle both.

```js
user?.profile?.nickname ?? "Anonymous"
```

### 4. Truthiness ⚠️ (Dart doesn't have this)

Dart's `if` only accepts a `bool`. JavaScript converts anything to true or false.

**Falsy:** `false`, `0`, `-0`, `""`, `null`, `undefined`, `NaN`. **Everything else is truthy**, including `"0"`, `"false"`, `[]` and `{}`.

This is why `||` and `??` differ:

```js
const count = 0;
count || 10   // 10 ← treats 0 as "missing" (usually a bug)
count ?? 10   // 0  ← only falls back on null/undefined
```

### 5. Always `===`, never `==` ⚠️

`==` converts types before comparing: `"5" == 5` is `true`, and `0 == ""` is `true`. `===` compares without conversion, like Dart's `==` for primitives.

Objects and arrays compare **by reference**: `[1] === [1]` is `false`.

### 6. Type conversion surprises

```js
"5" + 1    // "51" (+ with a string concatenates)
"5" - 1    // 4    (- converts to number)
Number("42")   // 42
Number("")     // 0   ⚠️ not NaN
Number("abc")  // NaN
NaN === NaN    // false. Use Number.isNaN(x)
typeof null    // "object" (a historic bug)
Array.isArray([])  // true; typeof [] is "object"
```

### 7. Strings

Template literals use **backticks** and `${}`. There's no `$name` shorthand.

```js
const greeting = `Hello, ${name}!`;
"  hi  ".trim()   // "hi"
```

### 8. Functions: no named parameters, so use object destructuring

| Dart | JavaScript |
|---|---|
| `int add(int a, int b) => a + b;` | `const add = (a, b) => a + b;` |
| `void greet({required String name, String greeting = 'Hi'})` | `function greet({ name, greeting = "Hi" } = {})` |
| `[int b = 0]` optional positional | `function f(a, b = 0)` |

⚠️ JavaScript doesn't check argument counts. Missing arguments become `undefined`, and extra ones are silently ignored.

```js
function createUser({ name, role = "member" } = {}) {
  return `${name} (${role})`;
}
createUser({ name: "Nikunj" });   // "Nikunj (member)"
createUser();                      // "undefined (member)" ← the `= {}` stops a crash
```

Function **declarations** (`function f() {}`) are hoisted, so you can call them before the line where they're defined. Arrow functions assigned to `const` aren't.

### 9. Semicolons

Optional (automatic semicolon insertion), but pick a style and let a formatter (Prettier) enforce it. This repo uses semicolons.

---

## Check yourself before writing notes

You're done when you can answer these without looking:

1. Why does `count || 10` give the wrong result when `count` is `0`, and what's the fix?
2. What's the JavaScript equivalent of Dart's `7 ~/ 2`, and why not `Math.floor`?
3. What does `Number("")` return, and why is that a trap when parsing user input?
4. How do you write a function with named, optional parameters?
5. Which values are falsy?
