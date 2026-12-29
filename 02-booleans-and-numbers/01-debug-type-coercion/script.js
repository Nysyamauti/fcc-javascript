// Replaced "10" with 10 to prevent string concatenation ("510")
const firstResult = 5 + 10;
console.log(`5 + 10 = ${firstResult}`);

// Replaced "Eight" with 8 to prevent a NaN result
const secondResult = 8 - 5;
console.log(`8 - 5 = ${secondResult}`);

// Replaced true with 1 for explicit numeric addition (true coerces to 1)
const thirdResult = 1 + 5;
console.log(`1 + 5 = ${thirdResult}`);

// Replaced false with 0 for explicit numeric addition (false coerces to 0)
const fourthResult = 0 + 8;
console.log(`0 + 8 = ${fourthResult}`);

// Replaced "10" with 10 for explicit multiplication (avoids implicit coercion)
const fifthResult = 10 * 2;
console.log(`10 * 2 = ${fifthResult}`);

// Replaced null with 0 for explicit addition (null coerces to 0)
const sixthResult = 0 + 22;
console.log(`0 + 22 = ${sixthResult}`);
