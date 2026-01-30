// =========================
// Modern JavaScript Syntax Lab
// =========================

// ! Exercise 1:

// a. Use `map()` to iterate over `nums`
// b. Create `numsTimesTwo` where each value is multiplied by 2
// c. Console log the new array

const nums = [13, 87, 2, 89, 12, 4, 90, 63];

const numsTimesTwo = nums.map((n) => n * 2);
console.log('Exercise 1:', numsTimesTwo);

// -------------------------------------------------------------

// ! Exercise 2:

// a. Destructure `pizzaToppings` into `firstIngredient` and `secondIngredient`
// b. Console log both variables

const pizzaToppings = ['Pineapple', 'Olives', 'Anchovies'];

const [firstIngredient, secondIngredient] = pizzaToppings;

console.log('Exercise 2:', firstIngredient);
console.log('Exercise 2:', secondIngredient);

// -------------------------------------------------------------

// ! Exercise 3:

// a. Destructure the provided `car` object into `make` and `model`
// b. Console log both variables

const car = {
  make: 'Audi',
  model: 'Q5',
};

const { make, model } = car;

console.log('Exercise 3:', make);
console.log('Exercise 3:', model);

// -------------------------------------------------------------

// ! Exercise 4:

// a. Duplicate `morePizzaToppings` using spread into `uncontroversialPizzaToppings`
// b. Console log `uncontroversialPizzaToppings`

const morePizzaToppings = ['Cheese', 'Sauce'];

const uncontroversialPizzaToppings = [...morePizzaToppings];

console.log('Exercise 4:', uncontroversialPizzaToppings);

// -------------------------------------------------------------

// ! Exercise 5:

// a. Duplicate `anotherCar` into `myCar` using object spread
// b. Change `myCar.make` and `myCar.model`
// c. Console log both objects

const anotherCar = {
  make: 'Toyota',
  model: 'RAV4',
};

const myCar = { ...anotherCar };

myCar.make = 'Subaru';
myCar.model = 'Outback';

console.log('Exercise 5 - anotherCar:', anotherCar);
console.log('Exercise 5 - myCar:', myCar);

// -------------------------------------------------------------

// ! Exercise 6:

// a. Define `propertyName` (string)
// b. Create `userProfile`
// c. Use `propertyName` as a dynamic key in `userProfile`
// d. Console log `userProfile`

const propertyName = 'username';

const userProfile = {
  [propertyName]: 'Liam',
};

console.log('Exercise 6:', userProfile);

// -------------------------------------------------------------

// ! Exercise 7:

// Follow the steps for import/export practice.
// IMPORTANT: This exercise requires TWO FILES.
// Below are the exact contents to copy/paste into each file.

// exportingFile.js

/*

export default 'Matt';
export const computer = 'MacBook Pro';

const age = 43;
const job = 'programmer';

export { age, job };

// importingFile.js

import name, { computer, age, job } from './exportingFile.js';

console.log('Exercise 7:', name, computer, age, job);

*/

// -------------------------------------------------------------

// ! Exercise 8:

// a. Create a function with parameters `noun` and `adjective`
// b. Default noun="cat", adjective="orange"
// c. Log: "The cat is orange." by default, but use supplied args when provided

function describeAnimal(noun = 'cat', adjective = 'orange') {
  console.log(`The ${noun} is ${adjective}.`);
}

console.log('Exercise 8:');
describeAnimal();
describeAnimal('dog', 'fluffy');

// -------------------------------------------------------------

// ! Exercise 9:

// Convert the given if/else into a ternary

const pizza = 'tasty';

pizza === 'tasty' ? console.log('Exercise 9: yum') : console.log('Exercise 9: yuck');

// -------------------------------------------------------------

// ! Exercise 10:

// ! 10.1 Set language using OR fallback
// a-d. Create `lang` that uses `localLangConfig` or defaults to 'en', then log it

const localLangConfig = null; // try 'es', 'fr', etc.

const lang = localLangConfig || 'en';
console.log('Exercise 10.1:', lang);

// ! 10.2 Set website theme using OR fallback
// a-c. Create `theme` that uses `savedUserTheme` or defaults to 'light', then log it

const savedUserTheme = null; // try 'dark', etc.

const theme = savedUserTheme || 'light';
console.log('Exercise 10.2:', theme);

// -------------------------------------------------------------

// ! Exercise 11:

const adventurer = {
  name: 'Alice',
};

console.log('Exercise 11:', adventurer.cat?.age);
