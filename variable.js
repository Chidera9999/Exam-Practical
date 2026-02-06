1. Variable Scope Exploration

```javascript
// Create a loop that counts from 1 to 5
// We'll use 'let' first to demonstrate scope issues
for (let i = 1; i <= 5; i++) {
console.log("Inside loop: " + i); // Print value inside the loop
}

// Try to access i outside the loop - this will cause a ReferenceError
// console.log("Outside loop: " + i); // Uncomment this to see the error: i is not defined

// Fix: Declare the counter outside the loop with 'var' or 'let' to make it accessible
let counter = 0; // Initialize outside
for (counter = 1; counter <= 5; counter++) {
console.log("Inside loop (fixed): " + counter); // Print inside
}
console.log("Final value outside loop: " + counter); // Now accessible, value is 6 (after last increment)

// What to discover:
// - When using 'let' inside the for loop, i is block-scoped to the loop and can't be accessed outside.
// - To make it accessible, declare it outside the loop.
// - The final value is 6 because the loop exits when counter > 5 (after incrementing to 6).
// Testing in browser console: Running the first loop shows 1-5 inside, error outside. Fixed version shows 1-5 inside and 6 outside.
```