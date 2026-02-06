3. Array Modification Practice

```javascript
const shoppingCart = ["apple", "bread", "milk"];
console.log("Initial cart:", shoppingCart); // ["apple", "bread", "milk"]

// Add 2 more items using push() - works because const allows modifying contents
shoppingCart.push("eggs");
shoppingCart.push("cheese");
console.log("After adding eggs and cheese:", shoppingCart); // ["apple", "bread", "milk", "eggs", "cheese"]

// Remove the last item using pop() - modifies contents
shoppingCart.pop();
console.log("After removing last item:", shoppingCart); // ["apple", "bread", "milk", "eggs"]

// Change the first item - modifies contents
shoppingCart[0] = "orange";
console.log("After changing first item:", shoppingCart); // ["orange", "bread", "milk", "eggs"]

// Try to reassign the entire array - this causes TypeError: Assignment to constant variable.
// shoppingCart = ["new", "array"]; // Uncomment to see error

// Final print
console.log("Final cart:", shoppingCart); // ["orange", "bread", "milk", "eggs"]

// What to observe:
// - push(), pop(), and index assignment work with const because they modify the array's contents.
// - Reassigning the variable (shoppingCart = ...) causes an error because const prevents reassignment.
// - Difference: const protects the reference (can't point to a new array), but allows changing what's inside the existing array.
// To break it: Try popping from empty array (returns undefined, array becomes []), or assigning non-number index.
```