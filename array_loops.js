5. Array Loop Analysis Challenge

```javascript
const scores = [85, 45, 92, 67, 55, 78, 34, 88, 91, 50, 73, 62];

// Efficient version: All calculations in a SINGLE loop
let passingCount = 0;
let failingCount = 0;
let highest = scores[0]; // Initialize with first score
let lowest = scores[0]; // Initialize with first score
let sum = 0; // For average

for (let i = 0; i < scores.length; i++) { // Start at 0, but highest/lowest already set
const score = scores[i];
sum += score; // Accumulate for average

if (score >= 60) {
passingCount++;
} else {
failingCount++;
}

if (score > highest) {
highest = score;
}
if (score < lowest) {
lowest = score;
}
}

const average = sum / scores.length;

// Print results
console.log("Passing:", passingCount); // 8
console.log("Failing:", failingCount); // 4
console.log("Highest:", highest); // 92
console.log("Lowest:", lowest); // 34
console.log("Average:", average); // 65.83333333333333

// Extension: Single loop is more efficient (O(n) time) vs. separate loops (O(n) each, but multiple passes).
// Hint followed: Initialized highest/lowest with first score, loop includes index 0.
// To break it: Empty array - division by zero for average (NaN), or invalid init for min/max (undefined if scores[0] doesn't exist).
```
