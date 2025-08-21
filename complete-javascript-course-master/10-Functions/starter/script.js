'use strict';
/*
// const booking = [];

const createBooking = function (
  flightNum,
  numPassenger = 1,
  price = 199 * numPassenger
) {
  // ES5
  //   numPassenger = numPassenger || 1;
  //   price = price || 199;
  const bookings = {
    flightNum,
    numPassenger,
    price,
  };
  console.log(bookings);
  //   booking.push(bookings);
};

createBooking('LH123');
createBooking('LH123', 2, 800);
createBooking('LH123', 2);
createBooking('LH123', 5);
createBooking('LH123', undefined, 1000);
// console.log(booking);
*/

/*
const oneWord = function (str) {
  return str.replace(/ /g, '').toLowerCase();
};

const upperFirstWord = function (str) {
  const [first, ...others] = str.split(' ');
  return [first.toUpperCase(), ...others].join(' ');
};

// higher-order function
const transformer = function (str, fn) {
  console.log(`Original string: ${str}`);
  console.log(`Tranformed string: ${fn(str)}`);

  console.log(`Tranformed by: ${fn.name}`);
};

transformer('JavaScript is the best!', upperFirstWord);
transformer('JavaScript is the best!', oneWord);

const high5 = function () {
  console.log('👋');
};

document.body.addEventListener('click', high5);

[1, 2, 3].forEach(high5);

// Practicing higher-order function

const add = function (arr) {
  let sum = 0;
  for (const i of arr) {
    sum += i;
  }
  return sum;
};

const mul = arr => {
  let sum = 1;
  for (const i of arr) {
    sum *= i;
  }
  return sum;
};

const calculater = function (arr, fn) {
  console.log(arr);
  console.log(`${fn.name} of Array: ${fn(arr)}`);
};

calculater([1, 2, 3, 4, 5], add);
calculater([7, 2, 3, 9, 1], mul);

///////////////////////////////////
// Function returning Functions

// const greet = function (greeting) {
//   return function (name) {
//     console.log(`${greeting} ${name}`);
//   };
// };

const greet = greeting => name => console.log(`${greeting} ${name}`);

greet('hello')('Akarshan');
const greeterHey = greet('hey');
greeterHey('Akarshan');
greeterHey('Rounak');

*/

/*

const AirAsia = {
  airline: 'AirAsia',
  iataCode: 'AR',
  bookings: [],
  book(flightNum, name) {
    console.log(
      `${name} booked a seat on ${this.airline} flight ${this.iataCode}${flightNum}`
    );
    this.bookings.push({ flight: `${this.iataCode}${flightNum}`, name });
  },
};

AirAsia.book(425, 'Akarshan Rounak');
AirAsia.book(156, 'Anokha Sahu');
console.log(AirAsia.bookings);

const indigo = {
  airline: 'Indigo',
  iataCode: 'IO',
  bookings: [],
};

const book = AirAsia.book;
// Does Not Work
// book(987, 'Anvi Sahu');

book.call(indigo, 23, 'Anvi Sahu');
console.log(indigo);
book.call(AirAsia, 23, 'Anvi Sahu');
console.log(AirAsia);

const Vistara = {
  airline: 'Vistara',
  iataCode: 'VA',
  bookings: [],
};

book.call(Vistara, 428, 'Dolly Rani');
console.log(Vistara);

// Apply method
const flightData = [203, 'Atul Kumar Sahu'];
book.apply(Vistara, flightData);
console.log(Vistara);

book.call(Vistara, ...flightData);
console.log(Vistara);

// Bind method
// book.call(indigo, 23, 'Anvi Sahu');
const bookIO = book.bind(indigo);
const bookVA = book.bind(Vistara);

bookIO(45, 'Chinmay Goyel');
console.log(indigo);

const bookIO45 = book.bind(indigo, 45);
bookIO45('Akanchha Sahu');
bookIO45('Anuja Sahu');

// With Event Listeners
AirAsia.planes = 300;
AirAsia.buyPlane = function () {
  console.log(this);
  this.planes++;
  console.log(this.planes);
};
// AirAsia.buyPlane();

document
  .querySelector('.buy')
  .addEventListener('click', AirAsia.buyPlane.bind(AirAsia));

// Partial application

const addTax = (rate, value) => value + value * rate;
console.log(addTax(0.1, 200));

const addVAT = addTax.bind(null, 0.23);
// const addVAT = (value ) => value + value * 0.23;

console.log(addVAT(100));
console.log(addVAT(23));

const addTaxRate = rate => value => value + value * rate;
const addVAT2 = addTaxRate(0.23);
console.log(addVAT2(100));
console.log(addVAT2(23));

*/

///////////////////////////////////////
// Coding Challenge #1

/* 
Let's build a simple poll app!

A poll has a question, an array of options from which people can choose, and an array with the number of replies for each option. This data is stored in the starter object below.

Here are your tasks:

1. Create a method called 'registerNewAnswer' on the 'poll' object. The method does 2 things:
  1.1. Display a prompt window for the user to input the number of the selected option. The prompt should look like this:
        What is your favourite programming language?
        0: JavaScript
        1: Python
        2: Rust
        3: C++
        (Write option number)
  
  1.2. Based on the input number, update the answers array. For example, if the option is 3, increase the value AT POSITION 3 of the array by 1. Make sure to check if the input is a number and if the number makes sense (e.g answer 52 wouldn't make sense, right?)
2. Call this method whenever the user clicks the "Answer poll" button.
3. Create a method 'displayResults' which displays the poll results. The method takes a string as an input (called 'type'), which can be either 'string' or 'array'. If type is 'array', simply display the results array as it is, using console.log(). This should be the default option. If type is 'string', display a string like "Poll results are 13, 2, 4, 1". 
4. Run the 'displayResults' method at the end of each 'registerNewAnswer' method call.

HINT: Use many of the tools you learned about in this and the last section 😉

BONUS: Use the 'displayResults' method to display the 2 arrays in the test data. Use both the 'array' and the 'string' option. Do NOT put the arrays in the poll object! So what shoud the this keyword look like in this situation?

BONUS TEST DATA 1: [5, 2, 3]
BONUS TEST DATA 2: [1, 5, 3, 9, 6, 1]

GOOD LUCK 😀
*/

/*

const poll = {
  question: 'What is your favourite programming language?',
  options: ['0: JavaScript', '1: Python', '2: Rust', '3: C++'],
  // This generates [0, 0, 0, 0]. More in the next section 😃
  answers: new Array(4).fill(0),

  registerNewAnswer() {
    const selectedOption = Number(
      prompt(
        `${this.question}\n${this.options.join('\n')}\n(Write option number)`
      )
    );
    typeof selectedOption === 'number' &&
      selectedOption < this.answers.length &&
      this.answers[selectedOption]++;
    this.displayResults();
    this.displayResults('string');
  },

  displayResults(type = 'array') {
    if (type === 'array') console.log(this.answers);
    else if (type === 'string')
      console.log('Poll results are ' + this.answers.join(', '));
  },
};

document
  .querySelector('.poll')
  .addEventListener('click', poll.registerNewAnswer.bind(poll));

poll.displayResults.call({ answers: [5, 2, 3] }, 'string');
poll.displayResults.call({ answers: [1, 5, 3, 9, 6, 1] });
poll.displayResults.apply({ answers: [1, 5, 3, 9, 6, 1] }, ['string']);
// poll.displayResults('5, 2, 3');

*/

/*
////////////////////////////////////////////
// IIFE

const runOnce = function () {
  console.log('This will never run again 1');
};

runOnce();

(function () {
  console.log('This will never run again 2');
  const isPrivate = 23;
})();
// console.log(isPrivate);

(() => console.log('This will never run again 3'))();

{
  const isPrivate = 15;
  var notPrivate = 45;
}
// console.log(isPrivate);
console.log(notPrivate);
*/

/*
/////////////////////////////////////////////
// Closures
const secureBooking = function () {
  let passengerCount = 0;
  return function () {
    passengerCount++;
    console.log(`${passengerCount} passenger`);
  };
};

const booker = secureBooking();

booker();
booker();
booker();
console.dir(booker);
*/

// Example 1
let f;
const g = function () {
  const a = 23;
  f = function () {
    console.log(a * 2);
  };
};

const h = function () {
  const b = 777;
  f = function () {
    console.log(b * 2);
  };
};

g();
f();
console.dir(f);

// Re-assigning f function
h();
f();
console.dir(f);

// Example 2
const boardPassengers = function (n, wait) {
  const perGroup = n / 3;

  setTimeout(function () {
    console.log(`We are now boarding all ${n} passeners`);
    console.log(`There are 3 groups, each with ${perGroup} passangers`);
  }, wait * 1000);

  console.log(`Will start boarding in ${wait} seconds`);
};
const perGroup = 1000;
boardPassengers(180, 3);
