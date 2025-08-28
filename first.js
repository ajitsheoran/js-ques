// let a = 15;
// let b = 5;
//  console.log("a+b =", a+b);
//   console.log("a-b =", a-b);
//    console.log("a/b =", a/b);
//      console.log("a*b =", a*b);
//       console.log("a%b =", a%b);
//        console.log("a++ =", a++);
//        console.log("++a =", ++a);
//          console.log("a-- =", a--);
//          console.log("--a =", --a);

//         //  <assiment value

//          a  += 8
//          a  -= 8

// console. log(a)

// {/* <cpmarison */}
// let comp1 = "8"
// let comp2 = 8
//  console.log(" comp1== comp2 is", comp1== comp2)
//   console.log(" comp1 != comp2 is", comp1!= comp2)
//   console.log(" comp1 === comp2 is", comp1 === comp2)
//   console.log(" comp1 !== comp2 is", comp1 !== comp2)

// //   <logical

// let x = 10;
// let y = 9
// console.log(x>y && x==7)
// console.log(x>y || x==7)
// console.log(!false)
// console.log(!true)

// console.log(a)

// if (x > 10) {
//   console.log("greater than 10");
// } else {
//   console.log("less than 10");
// }

// x > 10 && "greater than 10";
// console.log(new Date().getDay())

// let number = 76;
// if (number % 2 === 0) {
//   console.log(number + "is even");
// } else {
//   console.log(number + "is odd");
// }
// let hitesh = 16;
// let availableVoteAge = 18;
// if (hitesh >= availableVoteAge) {
//   console.log(hitesh + " age confirm vote age");
// } else {
//   console.log(hitesh + " HITESH naBALIK");
// }
// let day = 4;

// switch (day) {
//   case 1:
//     console.log("Monday");
//     break;
//   case 2:
//     console.log("Tuesday");
//     break;
//   case 3:
//     console.log("Wednesday");
//     break;
//   default:
//     console.log("Invalid day");
// }

// let name = "Ajit"; // Global scope

// function sayName() {
//   console.log(name); // Access possible
// }

// {/* <Function */}
// sayName(); // Ajit
// function greet() {
//   let message = "Hello"; // Local scope
//   console.log(message); // Works here
// }

// greet();
// // console.log(message); // ❌ Error: message is not defined

// {/* <block/> */}
// {
//   let  x= 20
//   const y= 30
// var z= 10
// }
// function outer() {
//   let name = "Ajit";

//   function inner() {
//     console.log("Hello", name);
//   }

//   return inner;
// }

// const greet = outer();
// greet(); // Hello Ajit

// function createCounter() {
//   let count = 0;

//   return function() {
//     count++;
//     console.log("Count:", count);
//   };
// }

// const counter1 = createCounter();
// counter1(); // Count: 1
// counter1(); // Count: 2

// const counter2 = createCounter();
// counter2(); // Count: 1
// let number = 76;
// if (number % 2 === 0) {
//   console.log(number + "is even");
// } else {
//   console.log(number + "is odd");
// }
// let hitesh = 16;
// let availableVoteAge = 18;
// if (hitesh >= availableVoteAge) {
//   console.log(hitesh + " age confirm vote age");
// } else {
//   console.log(hitesh + " HITESH naBALIK");
// }
// let naam = "Ajit";     // String
// let umar = 22;         // Number
// let isStudent = true;  // Boolean
// let fruits = ["Apple", "Mango", "Banana"]; // Array
// let person = { name: "Ajit", age: 22 };   // Object

// console.log(naam);
// console.log(umar);
// console.log(isStudent);
// console.log(fruits[1]);  // Mango
// console.log(person.name); // Ajit

// let city =" hisar"
// let car ="maruti"
// console.log( city)
// console.log(car)

// for (let i = 2; i <= 10; i++) {
//   console.log(`Table of ${i}`);
//   for (let j = 1; j <= 10; j++) {

//     console.log(`${i} x ${j} = ${i * j}`);
//   }
//   // console.log("");
// }


// let a = 10
// let b = ++a + --a + ++a + --a + --a + --a
// console.log(a-++I+===,b)
 

// let a = 5
// let b = a++ + ++a - --a - --a + ++a - --a
// console.log(a,b)
 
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
//  switch()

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
// sdnjsnd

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
