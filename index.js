// countToMillion.js

console.time("Execution Time");

let count = 0;
for (let i = 1; i <= 1_000_000_000_0; i++) {
  count = i; // doing a simple operation
}

console.timeEnd("Execution Time");
console.log("Final Count:", count);

