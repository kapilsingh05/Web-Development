// ---------------------------------------22--------------------------------------------------------------
console.log("Hello World 2!");

// let password = prompt("set your password");
// let newPass = password.trim();
// console.log(password);

// let str = "Kapil Singh";
// console.log(name.toUpperCase());
// console.log(name.toLowerCase());
// console.log(str.slice(5,10));
// console.log(str.replace("Kapil", "Kartik"));
// console.log(str.repeat(3));
// console.log(str.trim().toUpperCase());

// let students = ["Kapil", "Paras", "Anubhav"];
// console.log(students);
// students.push("Rohan")
// console.log(students);
// students.unshift("Gaurav");
// console.log(students);

// for the given start state of an array, change it to final form using methods.
// ['januar', 'july', march', 'august']
// ['july', 'june', 'march', 'august']

// let months = ['january', 'july', 'march', 'august'];
// months.shift();
// months.shift();
// months.unshift("june");
// months.unshift("july");
// console.log(months.concat(students));
// console.log(months.slice(1,3));
// console.log(months.splice(0,2,"july", "june"));

// console.log(months.reverse().indexOf("july"));

// let color = ["red", "yellow", "blue", "orange", "pink", "white"];
// console.log(color.splice(0,2,"black", "gray"));
// console.log(color.sort());

// create a nested array to show the following tic-tac-toe game state.
// X null O
// null X null 
// O null X

// let game = [ ["X", null, "O"], [null, "X", null], ["O", null, "X"]];
// console.log(game);

// let arr = [1, 2, 3, 4, 5, 6];
// let n = prompt("Write the value of n: ");
// let ans = arr.slice(-n);
// console.log(ans);

// let str = prompt("Please enter a string");
// if(str.length == 0){
//     console.log("string is empty");
// }
// else{
//     console.log("string is not empty");
// }

// 
// 4. write a js prog to test whether the character at the given (charater) index is lower case
// 5. write a js prog to strip leading and trailing spaces from a string.
// 6. write a js prog to ckeck if an element exists in an array or not.

// -----------------------------------------23------------------------------------------------------------------

// let n = prompt("Enter your number");
// for(let num=1; num<=10; num++){
//         console.log(`${n} X ${num} = ${n*num}`);   
// }

// let heroes = [
//         ["Ironman", "Spiderman", "Thor"],
//         ["Superman", "Wonder Woman", "flash"]
// ]

// for(let i =0; i<heroes.length; i++){
//         console.log(i, heroes[i], heroes[i].length);
//         for(let j=0; j<heroes[i].length; j++){
//                 console.log(`Heroes = ${j}, ${heroes[i][j]}`);
//         }
// }
// for(hero of heroes){
//         console.log("list of heros");
//         for(name of hero){
//                 console.log(name);
//         }
// }

// Write a JS program to delete all occurences of element 'num' in a given array.

// let arr = [1, 2, 3, 4, 5, 6, 2, 3]
// let num = 3;

// for(let i=0; i<arr.length; i++){
//         if(arr[i] == num){
//                 arr.splice(i, 1);
//         }
// }
// console.log(arr);

// Write a JS program to find the no. of digits in a number.

// let number = 2873253245652;
// let count = 0;
// let copy = number;
// while(copy > 0){
//         count++;
//         copy = Math.floor(copy/10);
// }
// console.log(count);

// write a jS program to find the sum of digits in a number.

// let number = 284357;
// let sum = 0;
// let copy = number;
// while(copy > 0){
//         digit = copy % 10;
//         sum += digit;
//         copy = Math.floor(copy/10);
// }
// console.log(sum);

// -------------------------------27---------------------------------------------

// let arr = [
//         {
//                 name: "kapil",
//                 marks: 83,
//         },
//         {
//                 name: "kapil",
//                 marks: 85,
//         },
//         {
//                 name: "kapil",
//                 marks: 83.3,
//         },
// ];

// arr.forEach((student) => {
//         console.log(student.marks);
// })
// console.log(arr);

// check if all numbers in our array are multiples of 10 or not.



// let ans = arr1.every((el) => el%10 == 0);
// console.log(ans);

// for(let i = 0; i < arr1.length; i++){
//         if(arr1[i] % 10 == 0){
//                 console.log("all numbers are multiples of 10");
//         }
//         else{
//                 console.log("numbers are not multiples of 10");
//         }
// }

// create a function to find the min number in an array.

// function getMin(arr1) {
//         let min = arr1.reduce((min, el) => {
//                 if (min < el) {
//                         return min;
//                 } else {
//                         return el;
//                 }
//         });
//         return min;
// }

// let arr1 = [10, 20, 30, 40, 5];
// console.log(getMin(arr1));

// let hel = ["hello", "world", "!"];
// console.log(newhel = [...hel]);

// let nArr = [2, 3, 4, 5, 6, 7];
// let newArr = [...nArr];

// ---------------------------assignment que of 27 -----------------------------------------

// Q.1 Square and sum the array elements using the arrow function and then find the average of the array.

// let arr = [1, 3, 5, 3, 7];
// const square = arr.map((arr) => arr*arr);
// console.log(square);

// let sum = square.reduce((acc, cur) => acc+cur, 0);
// let avg = sum/arr.length;
// console.log(avg);

// // Q.2 Create a new array using the map function whose each element is equal to the original element plus 5.

// const newArr = arr.map((arr) => arr+5);
// console.log(newArr);

// // Q.3 Create a new array whose elements are in uppercase of words present in the original array.

// let strings = ["adam", "bob", "catlyn", "donald", "eve"];
// console.log(strings.map((string) => string.toUpperCase()));


// // Q.4 Write a function called doubleAndReturnArgs which accepts an array and a variable number of arguments. The function should return a new array with the original array values and all of the additional arguments doubled.

// const doubleAndReturnArgs = (arrg, ...args) =>[
//         ...arrg,
//         ...args.map((v) => v*2)
// ];
// console.log(doubleAndReturnArgs([1, 2, 3], 4, 4));
// console.log(doubleAndReturnArgs([2], 10, 4));

//  Q.5 Write a function called mergeObjects that accepts two objects and returns a new object which contains all the keys and values of the first object and second object.

const mergeObject = {
        obj1: {
                name: "kapil",
                age: 20,
                branch: "CSE"
        },
        obj2: {
                name: "paras",
                age: 20,
                branch: "B.Tech AI/ML"
        }
};
console.log(mergeObject);
// const mergeObjects = (obj1, obj2) => ({...obj1, ...obj2});
// console.log(mergeObjects({a: 1, b: 2,}, {c: 3, d: 4}));
