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
 
