// Lesson 2 exercises. Replace each `throw` with your implementation.
// Run `npm test` from months/01-js-ts-react/exercises.
// Write these yourself.

/**
 * Return a new array with every price doubled.
 * doubleAll([10, 20]) → [20, 40]
 */
export function doubleAll(prices) {
  return prices.map((value) => value * 2);
}

/**
 * Return only the even numbers, in the same order.
 * evens([1, 2, 3, 4]) → [2, 4]
 */
export function evens(numbers) {
  return numbers.filter((number) => number % 2 === 0);
}

/**
 * Return the sum of the numbers. An empty array sums to 0.
 * sum([1, 2, 3]) → 6
 */
export function sum(numbers) {
  return numbers.reduce((total, number) => total + number, 0);
}

/**
 * users is an array of { name, active }.
 * Return the names of active users only.
 * activeNames([{ name: "Asha", active: true }, { name: "Ravi", active: false }]) → ["Asha"]
 */
export function activeNames(users) {
  let activeUser = users.filter((user) => user.active === true)
  return activeUser.map((user) => user.name)
}

/**
 * Return a new object with the same fields, but `age` increased by 1.
 * Do not change the original object.
 * birthday({ name: "Nikunj", age: 25 }) → { name: "Nikunj", age: 26 }
 */
export function birthday(user) {
  let updated = { ...user, age: user.age + 1 }
  return updated
}


/**
 * Return the first and last item of the array as a new array.
 * If the array is empty, return [undefined, undefined].
 * firstAndLast([10, 20, 30]) → [10, 30]
 */
export function firstAndLast(items) {
  return [items[0], items[items.length - 1]]
}

/**
 * Count how many times each word appears.
 * wordCount(["a", "b", "a"]) → { a: 2, b: 1 }
 */
export function wordCount(words) {
  const counts = {}
  for (const word of words) {
    counts[word] = (counts[word] ?? 0) + 1
  }
  return counts
}
