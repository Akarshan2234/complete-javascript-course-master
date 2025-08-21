'use strict';

//Scoping in Practice

/*
function calcAge(birthYear) {
  const age = 2037 - birthYear;

  function printAge() {
    let output = `${firstName} are ${age}, born in ${birthYear}`;
    console.log(output);
    if (birthYear >= 1981 && birthYear <= 1996) {
      var millenial = true;
      const firstName = 'Rounak';
      const str = `Oh, and you're a millenial, ${firstName}`;
      console.log(str);

      function add(a, b) {
        return a + b;
      }
      const output = 'NEW OUTPUT!';
    }
    // console.log(str);
    console.log(millenial);
    // console.log(add(2, 3));
    console.log(output);
  }

  printAge();

  return age;
}

const firstName = 'Akarshan';
calcAge(1991);
// console.log(age);
// printAge();

if (3 < 5) {
  var stat = false;
  let state = true;
}
console.log(stat);
// console.log(state);
// console.log(millenial);



////////////////////////////////

// Hoisting and TDZ in Practice

// Varibles

console.log(me);
// console.log(job);
// console.log(year);

var me = 'Jonas';
let job = 'teacher';
const year = 1991;

// Functions

console.log(addDecl(2, 3));
// console.log(addExpr(2, 3));
console.log(addArrow);
// console.log(addArrow(2, 3));

function addDecl(a, b) {
  return a + b;
}

const addExpr = function (a, b) {
  return a + b;
};

var addArrow = (a, b) => a + b;

// Example

console.log(undefined);
if (!numProducts) deleteShoppingCart();

var numProducts = 10;
function deleteShoppingCart() {
  console.log('All products deleted!');
}

var x = 1;
let y = 2;
const z = 3;

console.log(x === window.x);
console.log(y === window.y);
console.log(z === window.z);


///////////////////////////////////////////////

//The this keyword in practice
console.log(this);

const calcAge = function (birthYear) {
  console.log(2037 - birthYear);
  console.log(this);
};

calcAge(1991);

const calcAgeArrow = birthYear => {
  console.log(2037 - birthYear);
  console.log(this);
};

calcAgeArrow(1980);
const akarshan = {
  year: 2000,
  calcAge: function () {
    console.log(this);
    console.log(2037 - this.year);
  },
};

akarshan.calcAge();

const rounak = { year: 2002 };

rounak.calcAge = akarshan.calcAge;

rounak.calcAge();

const f = akarshan.calcAge;
// f();


var firstName = 'Rounak';
const akarshan = {
  firstName: 'Akarshan',
  year: 2000,
  calcAge: function () {
    console.log(this);
    console.log(2037 - this.year);

    //  Solution 1
    // const self = this; //self or that
    // const isMillenial = function () {
    //   console.log(self);
    //   console.log(self.year >= 1981 && self.year <= 1996);
    //   // console.log(this.year >= 1981 && this.year <= 1996);
    // };


    //Solution 2
    const isMillenial = () => {
      console.log(this);
      console.log(this.year >= 1981 && this.year <= 1996);
    };
    isMillenial();
  },
  greet: () => {
    console.log(`Hey ${this.firstName}`);
    console.log(this);
  },
};
akarshan.calcAge();
akarshan.greet();

// arguments keyword
const addExpr = function (a, b) {
  console.log(arguments);
  return a + b;
};

addExpr(2, 5);
addExpr(2, 5, 74, 12);

var addArrow = (a, b) => {
  console.log(arguments);
  return a + b;
};

// addArrow(4, 5);
*/

//////////////////////////////////////////
// Object Reference in practice (shallow vs. Deep copies)

const chinmay1 = {
  firstName: 'Chinmay',
  lastName: 'Goyel',
  age: 27,
};

function marryperson(originalPerson, newLastName) {
  originalPerson.lastName = newLastName;
  return originalPerson;
}

const marriedChinmay = marryperson(chinmay1, 'Agarwal');
// const marriedChinmay = chinmay1;
// marriedChinmay.lastName = 'Agarwal';

console.log('Before:', chinmay1);
console.log('After:', marriedChinmay);

const chinmay = {
  firstName: 'Chinmay',
  lastName: 'Goyel',
  age: 27,
  family: ['Tanmay', 'Akul'],
};

//Shallow copy
const chinmayCopy = { ...chinmay };
chinmayCopy.lastName = 'Agarwal';

chinmayCopy.family.push('Sneha');
chinmayCopy.family.push('Rishab');

console.log('Before:', chinmay);
console.log('After:', chinmayCopy);

// Deep copy/clone

const chinmayClone = structuredClone(chinmay);
chinmayClone.family.push('Amar');
chinmayClone.family.push('Kiran');

console.log('Original:', chinmay);
console.log('Clone:', chinmayClone);
