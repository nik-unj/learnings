// Optional live check. Run from months/01-js-ts-react/exercises:
//   node js/04-async/fetch-users.js
// Needs internet. Finish async.js first.

import { loadUserNames } from "./async.js";

const names = await loadUserNames();
console.log(names);
