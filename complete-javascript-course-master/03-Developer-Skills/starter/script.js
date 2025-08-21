// Remember, we're gonna use strict mode in all scripts now!
"use strict";

// function narcissistic(value) {
//   // Code me to return true or false
//   let digit = 0;
//   let copy = value;
//   let sum = 0;
//   while (copy >= 1) {
//     copy = Math.trunc(copy / 10);
//     digit++;
//     console.log('1');
//   }
//   copy = value;
//   while (copy >= 1) {
//     sum = sum + (copy % 10) ** digit;
//     copy = Math.trunc(copy / 10);
//   }
//   console.log(sum);
//   return sum === value;
// }

// console.log(narcissistic(153));

// var countSheep = function (num) {
//   //your code here
//   let text = '';
//   for (let i = 1; i <= num; i++)
//     //      process.stdout.write(`${i} sheep...`);
//     text = text + `${i} sheep...`;

//   return text;
// };

// CSV representation of array

// function toCsvText(array) {
//   // good luck

//   return array.map((row) => row.join(",")).join("\n");
// }

// function toCsvText(array) {
//   // good luck
//   let text = "";
//   for (let i = 0; i < array.length; i++) {
//     text = text + `${array[i]}\n`;
//   }
//   return text;
// }

// let arr = [
//   [0, 1, 2, 3, 4],
//   [10, 11, 12, 13, 14],
//   [20, 21, 22, 23, 24],
//   [30, 31, 32, 33, 34],
// ];

// console.log(toCsvText(arr));

const temp1 = [17, 21, 23];

const printForcast = function (arr) {
  let str = "...";
  let str2 = "\u00b0";
  for (let i = 0; i < arr.length; i++)
    str += `${(arr[i], str2)}C in ${i + 1} days..`;
  return str;
};

console.log(printForcast(temp1));
