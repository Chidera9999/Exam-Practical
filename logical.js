2. Logical Operators Challenge

```javascript
function canEnterVenue(age, hasID, hasParentConsent) {
// Check conditions with logical operators
if (age >= 18 && hasID) {
return "Access granted: You are 18+ with valid ID."; // 18+ with ID
} else if (age >= 13 && age <= 17 && hasParentConsent && hasID) {
return "Access granted: You are 13-17 with parent consent and valid ID."; // 13-17 with consent and ID
} else if (age < 13) {
return "Access denied: Under 13 cannot enter at all."; // Under 13 always denied
} else if (!hasID) {
return "Access denied: Missing valid ID."; // No ID
} else if (age >= 13 && age <= 17 && !hasParentConsent) {
return "Access denied: 13-17 without parent consent."; // 13-17 without consent
} else {
return "Access denied: Unknown reason."; // Catch-all, but shouldn't hit
}
}

// Test scenarios
console.log(canEnterVenue(25, true, false)); // Access granted: You are 18+ with valid ID.
console.log(canEnterVenue(16, true, true)); // Access granted: You are 13-17 with parent consent and valid ID.
console.log(canEnterVenue(16, true, false)); // Access denied: 13-17 without parent consent.
console.log(canEnterVenue(10, true, true)); // Access denied: Under 13 cannot enter at all.
console.log(canEnterVenue(20, false, false)); // Access denied: Missing valid ID.
console.log(canEnterVenue(15, false, true)); // Access denied: Missing valid ID.

// Bonus: Added detailed messages as returns.
// To break it: Try invalid inputs like negative age or non-boolean - JS will coerce, but logic might fail (e.g., age=-5 denies as under 13).
```