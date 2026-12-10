// function hello(){
//     console.log("hello");
// }

// function rollDice(){
//     let rand = Math.floor(Math.random() * 6) + 1;
//     console.log(rand);
// }
// // rollDice();

// function avg(a, b, c){
//     let avg = (a+b+c)/3;
//     console.log(avg);
// }
// // avg(3,5,7);

// function MultiTable(n){
//     for(let i=1; i<=10; i++){
//         console.log(`${n} X ${i} = ${n*i}`);
//     }
// }
// // MultiTable(5);

// function getsum(n){
//     let sum = 0;
//     for(let i=1; i<=n; i++){
//         sum += i;
//     }
//     return sum;
// }

// console.log(getsum(5));


// let str = ["hii", "hello", "bye", "!"];

// // function concat(str){
// //     let result = " ";

// //     for(let i=0; i<str.length; i++){
// //         result +=str[i];
// //     }
// //     return result;

// // }

// let concat = (str) => {
//     let result = " ";

//     for(let i=0; i<str.length; i++){
//         result +=str[i];
//     }
//     return result;
// };
// console.log(concat(str));

// function sum(a, b){
//     console.log(a+b);
// }
// // console.log(sum(5, 10));

// // Write an arrow function that returns the square of a number "n".

// let squr = (n) => (n*n);
// console.log(squr(2));

// // Wrie a function that prints "hello World" 5 times at intervls of 2s each.

// let id = setInterval(() => {
//     console.log("Hello World!");
// }, 2000);
// setTimeout(() => {
//     clearInterval(id);
//     console.log("Clear interval");
// },10000);


// -------------------------------Practice Qurestions of chapter 26 ------------------------------

// Q1. Write an arrow function named arryAverage that accepts an array of numbers and returns the average of those numbers.

let arrayAverage = (arr) => {
    let total = 0;
    for (let i = 0; i < arr.length; i++) {
        total = total + arr[i];
    }
    return total / arr.length;
};

let arr = [5, 5, 5, 5, 5, 5];
console.log(arrayAverage(arr));

// Write an arrow function named isEven() that takes a single number as argument and returns if it is evern or not.

const isEven = (n) => {
    if (n % 2 == 0) {
        console.log("Even number");
    }
};

console.log(isEven(4));


const object = {
    message: 'Hello, World!',
    logMessage(){
        console.log(this.message);
    }
};
setTimeout(object.logMessage, 1000);