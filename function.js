4. Function Return Values Lab

```javascript
function calculateTax(price, taxRate) {
// Calculate and return price + tax
return price + (price * taxRate);
}

function formatPrice(amount) {
// Return formatted string like "$45.99" - use toFixed for 2 decimals
return "$" + amount.toFixed(2);
}

function processOrder(price, quantity, taxRate) {
// Calculate subtotal
const subtotal = price * quantity;
// Add tax using calculateTax()
const totalWithTax = calculateTax(subtotal, taxRate);
// Format using formatPrice()
const formatted = formatPrice(totalWithTax);
// Return the formatted result
return formatted;
}

// Test it
const orderTotal = processOrder(25.99, 3, 0.08);
console.log("Your total is:", orderTotal); // Your total is: $84.20

// Additional tests
console.log(processOrder(10, 2, 0.05)); // $21.00
console.log(processOrder(50, 1, 0.10)); // $55.00

// Challenge: If you forget return statements, functions return undefined.
// E.g., if calculateTax forgets return, totalWithTax is undefined, formatPrice gets NaN, result is "$NaN".
// To break it: Pass non-numbers (e.g., string price) - causes NaN in calculations.
```