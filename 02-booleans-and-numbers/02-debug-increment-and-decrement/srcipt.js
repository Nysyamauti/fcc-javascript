let counter = 10;
console.log(`Counter is currently ${counter}`);

// Replaced postfix (counter++) with prefix (++counter) to return the incremented value immediately
let updatedCounter = ++counter;
console.log(`Counter is now ${updatedCounter}`);

let score = 8;
console.log(`Score is currently ${score}`);

// Replaced prefix (++score) with postfix (score++) to return the current value before incrementing
let finalScore = score++;
console.log(`Score is still ${finalScore}`);

let coins = 3;
console.log(`Coins is currently ${coins}`);

// Replaced postfix (coins--) with prefix (--coins) to return the decremented value immediately
let updatedCoins = --coins;
console.log(`Coins is now ${updatedCoins}`);

let health = 7;
console.log(`Health is currently ${health}`);

// Replaced prefix (--health) with postfix (health--) to return the current value before decrementing
let newHealth = health--;
console.log(`Health is still ${newHealth}`);
