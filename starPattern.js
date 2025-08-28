// let number = parseInt(prompt("Enter a number:")); // Take input from user
number = 1
if (number > 0) {
    console.log("The number is Positive.");
} else if (number < 0) {
    console.log("The number is Negative.");
} else {
    console.log("The number is Zero.");
}
// Write a program that checks if a person is eligible to vote (age ≥ 18) and also checks if they have a voter ID.
let hitesh = 16;
let availableVoteAge = 18;
if (hitesh >= availableVoteAge) {
  console.log(hitesh + " age confirm vote age");
} else {
  console.log(hitesh + "  naBALIK");
}
// // 3.Use a switch statement to print the day of the week based on a number (1-7).
switch(dayNumber) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Saturday");
    break;
  default:
    console.log("Invalid day number (1-7 only)");
}
//4 Rewrite the if...else statement question using the ternary operator to check if a person is greater than 18 or not .
let age = 20;

if (age >= 18) {
  console.log(" hitesh is Adult");
} else {
  console.log("Hitesh is Minor");
}
// Check if a number is between 10 and 20 (inclusive) using logical operators.

let x = 10;
let y = 20
console.log(x<y && x==10)

console.log(x>y || x==7)

// 4.Check if a number is between 10 and 20 (inclusive) using logical operators.

// 5 Function and type of functions.
// function is a block statment that perform given Task
// or ak returm function hota h

//  Question 11: write type of following:
// console.log(null + 1);
// console.log("5" + 3);
// console.log("5" - 3);
// console.log(true + false);
//  numerber
//   string
// string
// 4 bullean\

// Question 12: Print even numbers between 1 to 20

for (let i = 2; i <= 20; i += 2) {
  console.log(i);

}
