'use strict';

/*
const Person = function (firstName, birthYear) {
  // Instance properties
  this.firstName = firstName;
  this.birthYear = birthYear;

  //   Never do this
  //   this.calcAge = function () {
  //     console.log(2037 - this.birthYear);
  //   };
};

const akarshan = new Person('Akarshan', 2002);
console.log(akarshan);

Person.hey = function () {
  console.log(`Hey their 👋`);
  console.log(this);
};

Person.hey();
// akarshan.hey();
/*
const ravi = new Person('Ravi', 2000);
console.log(ravi);

console.log(ravi instanceof Person);

// prototypes
console.log(Person.prototype);

Person.prototype.calcAge = function () {
  console.log(2037 - this.birthYear);
};

akarshan.calcAge();
ravi.calcAge();

console.log(akarshan.__proto__);
console.log(akarshan.__proto__ === Person.prototype);

console.log(Person.prototype.isPrototypeOf(akarshan));
console.log(Person.prototype.isPrototypeOf(ravi));
console.log(Person.prototype.isPrototypeOf(Person));

Person.prototype.species = 'Homo Sapiens';
console.log(akarshan.species, ravi.species);

console.log(akarshan.hasOwnProperty('firstName'));
console.log(akarshan.hasOwnProperty('species'));

console.log(akarshan.__proto__);
// object.prototype( top of prototype chain)
console.log(akarshan.__proto__.__proto__);
console.log(akarshan.__proto__.__proto__.__proto__);

console.log(Person.prototype.constructor);
console.dir(Person.prototype.constructor);

const arr = [1, 2, 3, 2, 3, 1, 5]; // new Array === []
console.log(arr.__proto__);
console.log(arr.__proto__ === Array.prototype);

console.log(arr.__proto__.__proto__);

Array.prototype.unique = function () {
  return [...new Set(this)];
};

console.log(arr.unique());

const h1 = document.querySelector('h1');
console.dir(h1);

console.dir(x => x + 1);
*/

///////////////////////////////////////////////////
// Coding Challenge #1

/* 
1. Use a constructor function to implement a Car. A car has a make and a speed property. The speed property is the current speed of the car in km/h;
2. Implement an 'accelerate' method that will increase the car's speed by 10, and log the new speed to the console;
3. Implement a 'brake' method that will decrease the car's speed by 5, and log the new speed to the console;
4. Create 2 car objects and experiment with calling 'accelerate' and 'brake' multiple times on each of them.

DATA CAR 1: 'BMW' going at 120 km/h
DATA CAR 2: 'Mercedes' going at 95 km/h

GOOD LUCK 😀
*/

/*
const Car = function (make, speed) {
  this.make = make;
  this.speed = `${speed} km/hr`;
};

Car.prototype.accelerate = function () {
  this.speed = `${Number.parseInt(this.speed) + 10} km/hr`;
  console.log(`${this.make} is going at ${this.speed}`);
};

Car.prototype.brake = function () {
  this.speed = `${parseInt(this.speed) - 5} km/hr`;
  console.log(`${this.make} is going at ${this.speed}`);
};

const car1 = new Car('BMW', 120);
const car2 = new Car('Mercedes', 95);
car1.accelerate();
car1.accelerate();
car1.brake();
car1.accelerate();
car2.accelerate();
car2.brake();

*/

// class expression
// const PersonCl = class {};

/*
// class declaration

class PersonCl {
  constructor(fullName, birthYear) {
    this.fullName = fullName;
    this.birthYear = birthYear;
  }

  // Instance methods
  // Methods will be added to .protype property
  calcAge() {
    return 2037 - this.birthYear;
  }
  details() {
    console.log(`Name: ${this.fullName} \nAge:${this.calcAge()}`);
  }
  get age() {
    return 2037 - this.birthYear;
  }
  // set a property that already exists
  set fullName(name) {
    console.log(name);
    if (name.includes(' ')) this._fullName = name;
    else alert(`${name} is not a full name!`);
  }

  get fullName() {
    return this._fullName;
  }

  // static method
  static hey() {
    console.log(`Hey their 👋`);
    console.log(this);
  }
}

PersonCl.prototype.greet = function () {
  console.log(`Hey ${this.fullName}`);
};

const rounak = new PersonCl('Akarshan Rounak', 1996);
console.log(rounak);

console.log(rounak.__proto__ === PersonCl.prototype);
console.log(rounak);
rounak.greet();
rounak.details();
console.log(rounak.age);

// 1. Classes are not hoisted
// 2. class are first-class citizens

const ravi = new PersonCl('Ravi Chaudhary', 1999);

PersonCl.hey();
*/

/*
const Personproto = {
  calcAge() {
    console.log(2037 - this.birthYear);
  },
  init(firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
  },
};

const vishal = Object.create(Personproto);
console.log(vishal);
vishal.fullName = 'Vishal Bharti';
vishal.birthYear = 1992;
vishal.calcAge();

console.log(vishal);
console.log(vishal.__proto__ === Personproto);

const anokha = Object.create(Personproto);
anokha.init('Anokha', 1995);
console.log(anokha);
anokha.calcAge();
*/

///////////////////////////////////////
// Coding Challenge #2

/* 
1. Re-create challenge 1, but this time using an ES6 class;
2. Add a getter called 'speedUS' which returns the current speed in mi/h (divide by 1.6);
3. Add a setter called 'speedUS' which sets the current speed in mi/h (but converts it to km/h before storing the value, by multiplying the input by 1.6);
4. Create a new car and experiment with the accelerate and brake methods, and with the getter and setter.

DATA CAR 1: 'Ford' going at 120 km/h

GOOD LUCK 😀
*/

/*
class Car {
  constructor(make, speed) {
    this.make = make;
    this.speed = speed;
  }
  accelerate() {
    this.speed += 10;
    console.log(`${this.make} is going at ${this.speed} km/h`);
  }

  brake() {
    this.speed -= 5;
    console.log(`${this.make} is going at ${this.speed} km/h`);
  }

  get speedUS() {
    return this.speed / 1.6;
  }

  set speedUS(speed) {
    this.speed = speed * 1.6;
  }
}

const car1 = new Car('Ford', 120);
console.log(car1);
car1.accelerate();
car1.accelerate();
car1.brake();
car1.accelerate();
car1.brake();
console.log(car1.speedUS);
car1.speedUS = 100;
car1.brake();
*/

/////////////////////////////////////////////
// Inheritance Between "Classes": Constructor functions

/*
const Person = function (firstName, birthYear) {
  this.firstName = firstName;
  this.birthYear = birthYear;
};

Person.prototype.calcAge = function () {
  console.log(2037 - this.birthYear);
};

const Student = function (firstName, birthYear, course) {
  Person.call(this, firstName, birthYear);
  this.course = course;
};

Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;
Student.prototype.introduce = function () {
  console.log(`My name is ${this.firstName} and I study ${this.course}`);
};

const hritik = new Student('Hritik', 1999, 'Computer Science');
hritik.introduce();
hritik.calcAge();

console.log(hritik.__proto__);
console.log(hritik.__proto__.__proto__);

// const sam = new Person('Sambhu', 1995);

// console.log(sam.__proto__);
// console.log(sam.__proto__.__proto__);

// console.log(hritik instanceof Student);
// console.log(hritik instanceof Person);
// console.log(hritik.constructor);

*/

///////////////////////////////////////
// Coding Challenge #3

/* 
1. Use a constructor function to implement an Electric Car (called EV) as a CHILD "class" of Car. Besides a make and current speed, the EV also has the current battery charge in % ('charge' property);
2. Implement a 'chargeBattery' method which takes an argument 'chargeTo' and sets the battery charge to 'chargeTo';
3. Implement an 'accelerate' method that will increase the car's speed by 20, and decrease the charge by 1%. Then log a message like this: 'Tesla going at 140 km/h, with a charge of 22%';
4. Create an electric car object and experiment with calling 'accelerate', 'brake' and 'chargeBattery' (charge to 90%). Notice what happens when you 'accelerate'! HINT: Review the definiton of polymorphism 😉

DATA CAR 1: 'Tesla' going at 120 km/h, with a charge of 23%

GOOD LUCK 😀
*/

/*
const Car = function (make, speed) {
  this.make = make;
  this.speed = `${speed} km/hr`;
};

Car.prototype.accelerate = function () {
  this.speed = `${Number.parseInt(this.speed) + 10} km/hr`;
  console.log(`${this.make} is going at ${this.speed}`);
};

Car.prototype.brake = function () {
  this.speed = `${parseInt(this.speed) - 5} km/hr`;
  console.log(`${this.make} is going at ${this.speed}`);
};

const EV = function (make, speed, charge) {
  Car.call(this, make, speed);
  this.charge = charge;
};

EV.prototype = Object.create(Car.prototype);
EV.prototype.constructor = EV;

EV.prototype.chargeBattery = function (chargeTo) {
  this.charge = chargeTo;
};

EV.prototype.accelerate = function () {
  this.speed = `${Number.parseInt(this.speed) + 20} km/hr`;
  this.charge--;
  console.log(
    `${this.make} is going at ${this.speed}, with a charge of ${this.charge}%`
  );
};

const car1 = new EV('tesla', 120, 23);

car1.accelerate();
car1.accelerate();
car1.brake();
car1.accelerate();
car1.chargeBattery(80);
car1.accelerate();

*/

////////////////////////////////////////////////////
// Inheritance Between "Classes": ES6 Classes

/*
class PersonCl {
  constructor(fullName, birthYear) {
    this.fullName = fullName;
    this.birthYear = birthYear;
  }

  // Instance methods
  // Methods will be added to .protype property
  calcAge() {
    console.log(2037 - this.birthYear);
  }

  get age() {
    return 2037 - this.birthYear;
  }
  // set a property that already exists
  set fullName(name) {
    console.log(name);
    if (name.includes(' ')) this._fullName = name;
    else alert(`${name} is not a full name!`);
  }

  get fullName() {
    return this._fullName;
  }

  // static method
  static hey() {
    console.log(`Hey their 👋`);
    console.log(this);
  }
}

// class StudentCl extends PersonCl {}

// const chinmay = new StudentCl('Chinmay Goyel', 1998);

class StudentCl extends PersonCl {
  constructor(fullName, birthYear, course) {
    // Always needs to happen first!
    super(fullName, birthYear);
    this.course = course;
  }

  introduce() {
    console.log(`My name is ${this.fullName} and I study ${this.course}`);
  }

  calcAge() {
    console.log(
      `I'm ${
        2037 - this.birthYear
      } year old, but as a student I feel more like ${
        2037 - this.birthYear + 10
      }`
    );
  }
}

const chinmay = new StudentCl('Chinmay Goyel', 1998, 'M.Pharm');
console.log(chinmay);
chinmay.introduce();
chinmay.calcAge();

*/

//////////////////////////////////////////////////
// Inheritance Between "Classes" : Object.create

/*
const Personproto = {
  calcAge() {
    console.log(2037 - this.birthYear);
  },
  init(firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
  },
};

const vishal = Object.create(Personproto);

const StudentProto = Object.create(Personproto);
StudentProto.init = function (firstName, birthYear, course) {
  Personproto.init.call(this, firstName, birthYear);
  this.course = course;
};
StudentProto.introduce = function () {
  console.log(`My name is ${this.firstName} and I study ${this.course}`);
};
const ajay = Object.create(StudentProto);
ajay.init('ajay', 2010, 'Computer Science');
ajay.introduce();
ajay.calcAge();
console.log(ajay);

*/

/*

class Account {
  constructor(owner, currency, pin) {
    this.owner = owner;
    this.currency = currency;
    this.pin = pin;
    this.movements = [];
    this.locale = navigator.language;

    console.log(`Thanks for opening account, ${owner}`);
  }

  // Public interface
  deposite(val) {
    this.movements.push(val);
  }
  withdraw(val) {
    this.deposite(-val);
  }
}

const acc1 = new Account('Akarshan', 'Rupee', 1111);
// acc1.movements.push(250);
// acc1.movements.push(-100);

acc1.deposite(250);
acc1.withdraw(100);
console.log(acc1);
*/

// //////////////////////////////////////////
// Encapsulation: Private Class Fields and Methods

// 1) Public fields
// 2) Private fields
// 3) Public methods
// 4) Private methods
// STATIC version of these 4

/*
class Account {
  locale = navigator.language;
  bank = 'Bankist';
  #movements = [];
  #pin;
  constructor(owner, currency, pin) {
    this.owner = owner;
    this.currency = currency;
    this.#pin = pin;
    // this.movements = [];
    // this.locale = navigator.language;

    console.log(`Thanks for opening account, ${owner}`);
  }

  // Public interface(API)
  getMovements() {
    return this.#movements;
  }
  deposite(val) {
    this.#movements.push(val);
    return this;
  }
  withdraw(val) {
    this.deposite(-val);
    return this;
  }

  #approveLoan(val) {
    return true;
  }
  requestLoan(val) {
    if (this.#approveLoan(val)) {
      this.deposite(val);
      console.log(`Loan approved`);
    }
    return this;
  }
}

const acc1 = new Account('Akarshan', 'Rupee', 1111);
// acc1.deposite(250);
// acc1.withdraw(100);
acc1.deposite(300).withdraw(100).withdraw(50).requestLoan(25000).withdraw(4000);

console.log(acc1);

*/

///////////////////////////////////////
// Coding Challenge #4

/* 
1. Re-create challenge #3, but this time using ES6 classes: create an 'EVCl' child class of the 'CarCl' class
2. Make the 'charge' property private;
3. Implement the ability to chain the 'accelerate' and 'chargeBattery' methods of this class, and also update the 'brake' method in the 'CarCl' class. They experiment with chining!

DATA CAR 1: 'Rivian' going at 120 km/h, with a charge of 23%

GOOD LUCK 😀
*/

class CarCl {
  constructor(make, speed) {
    this.make = make;
    this.speed = speed;
  }

  accelerate() {
    this.speed = this.speed + 10;
    console.log(`${this.make} is going at ${this.speed}km/hr`);
  }

  brake() {
    this.speed = this.speed - 5;
    console.log(`${this.make} is going at ${this.speed}km/hr`);
    return this;
  }
}

class EVCl extends CarCl {
  #charge;
  constructor(make, speed, charge) {
    super(make, speed);
    this.#charge = charge;
  }

  chargeBattery(chargeTo) {
    this.#charge = chargeTo;
    return this;
  }

  accelerate() {
    this.speed = this.speed + 20;
    this.#charge--;
    console.log(
      `${this.make} is going at ${this.speed} km/hr, with a charge of ${
        this.#charge
      }%`
    );
    return this;
  }
}

const rivian = new EVCl('Rivian', 120, 23);

rivian
  .accelerate()
  .accelerate()
  .brake()
  .accelerate()
  .chargeBattery(80)
  .accelerate();
