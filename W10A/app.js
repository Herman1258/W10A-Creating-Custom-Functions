// Function 1: add two numbers, then multiply by five
function addThenMultiply(a, b) {
  return (a + b) * 5;
}

// Function 2: true if string is longer than 10 characters
function isLongString(str) {
  return str.length > 10;
}

// Function 3 (BONUS): first element starting with "ph"
function firstStartsWithPh(arr) {
  return arr.find(item => item.startsWith("ph"));
}

// Testing Function 1
console.log(addThenMultiply(1, 2));   // 15
console.log(addThenMultiply(10, 5));  // 75
console.log(addThenMultiply(-3, 8));  // 25

// Testing Function 2
console.log(isLongString("Hello"));              // false
console.log(isLongString("JavaScript rocks"));   // true
console.log(isLongString("exactly 10"));         // false

// Testing Function 3 (BONUS)
console.log(firstStartsWithPh(["apple", "phone", "photo"]));  // "phone"
console.log(firstStartsWithPh(["phase", "bank", "phrase"]));  // "phase"
console.log(firstStartsWithPh(["cat", "dog"]));              // undefined
