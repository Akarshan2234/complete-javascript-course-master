//LECTURE: Functions
const describeCountry = function (country, population, capitalCity) {
  return `${country} has ${population} million pepole and its captial city is ${capitalCity}`;
};

const descIndia = describeCountry("India", 1420, "Delhi");
const descFinland = describeCountry("Finland", 6, "Helsinki");
const descUSA = describeCountry("USA", 333, "Washington, D.C.");
console.log(descIndia);
console.log(descFinland);
console.log(descUSA);

// LECTURE: Function Declarations vs. Expressions

function percentageOfWorld1(population) {
  return (population / 7900) * 100;
}

// const perIndia = percentageOfWorld1(1420);
// const perFinland = percentageOfWorld1(6);
// const perUSA = percentageOfWorld1(333);

// console.log(perIndia,perFinland,perUSA);

const percentageOfWorld2 = function (population) {
  return (population / 7900) * 100;
};

const perIndia = percentageOfWorld2(1420);
const perFinland = percentageOfWorld2(6);
const perUSA = percentageOfWorld2(333);

console.log(perIndia, perFinland, perUSA);

// LECTURE: Arrow Functions

const percentageOfWorld3 = (population) => (population / 7900) * 100;

// LECTURE: Functions Calling Other Functions

const describePopulation = (country, population) =>
  console.log(
    `${country} has ${population} million people which is about ${percentageOfWorld3(
      population
    )}% of the world.`
  );

describePopulation("India", 1420);
describePopulation("Finland", 6);
describePopulation("USA", 333);

//LECTURE: Introduction to Arrays

// const populations =new Array(1420,6,333,1410);
// console.log(populations.length===4);
// const percentages= [
//     percentageOfWorld1(populations[0]),
//     percentageOfWorld1(populations[1]),
//     percentageOfWorld1(populations[2]),
//     percentageOfWorld2(populations[3])];
// console.log(percentages);

// LECTURE: Basic Array Operations (Methods)

const neighbours = ["Bangladesh", "Pakistan", "Srilanka", "Nepal"];
console.log(neighbours.push("Utopia"));

console.log(neighbours);
console.log(neighbours.pop());
console.log(neighbours);
if (!neighbours.includes("Germany"))
  console.log("Probably not a central European country :D");
const index = neighbours.indexOf("Pakistan");
neighbours[index] = "China";
console.log(neighbours);

// LECTURE: Introduction to Objects
const myCountry = {
  country: "India",
  capital: "Delhi",
  language: "Hindi",
  population: 1420,
  neighbours: ["Bangladesh", "Pakistan", "Srilanka", "Nepal"],
};

console.log(myCountry);

// LECTURE: Dot vs. Bracket Notation
// myCountry.population -=2;
// // myCountry["population"] +=2;
// console.log(`${myCountry.country} has ${myCountry.population} million ${myCountry.language}-speaking people, ${myCountry.neighbours.length} neighbouring countries and a capital called ${myCountry.capital}.`);

// LECTURE: Object Methods

myCountry.describe = function () {
  console.log(
    `${this.country} has ${this.population} million ${this.language}-speaking people, ${this.neighbours.length} neighbouring countries and a capital called ${this.capital}.`
  );
};

myCountry.describe();

myCountry.checkIsland = function () {
  this.isIsland = this.neighbours.length === 0 ? true : false;
  return this.isIsland;
};

console.log(myCountry.checkIsland());
console.log(myCountry);

// LECTURE: Iteration: The for Loop

for (let i = 1; i <= 50; i++) {
  console.log(`Voter number ${i} is currently voting✌️`);
}

// LECTURE: Looping Arrays, Breaking and Continuing

const populations = new Array(1420, 6, 333, 1410);
console.log(populations.length === 4);
const percentages2 = [];

for (let i = 0; i < populations.length; i++)
  percentages2[i] = percentageOfWorld1(populations[i]);

console.log(percentages2);

// LECTURE: Looping Backwards and Loops in Loops

const listOfNeighbours = [
  ["Canada", "Mexico"],
  ["Spain"],
  ["Norway", "Sweden", "Russia"],
];

for (let i = 0; i < listOfNeighbours.length; i++) {
  for (let j = 0; j < listOfNeighbours[i].length; j++) {
    console.log(`Neighbour: ${listOfNeighbours[i][j]}`);
  }
}

// LECTURE: The while Loop
const percentages3 = [];
let i = 0;

while (i < populations.length) {
  percentages3[i] = percentageOfWorld1(populations[i]);
  i++;
}

console.log(percentages3);
