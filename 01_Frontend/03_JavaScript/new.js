// console.log("Hello World!!")

// variables: -----------------------------------------------------------------------------------------------

// var a = 34;
// let c = 36;
// var b = "Kapil Singh";
// console.log(a, b);
// console.log(a+c);

// objects: -----------------------------------------------------------------------------------------------

// let o = {
//     name : "Kapil Singh",
//     "job code": 34423,
//     salary: 500,
// }
// console.log(o);
// o.salary = "100K";
// console.log(o);

// conditions: -----------------------------------------------------------------------------------------------

// let age = 4;
// if(age> 18){
//     console.log("you can vote");
// }
// else{
//     console.log("You can not vote.");
// }

// loops: -----------------------------------------------------------------------------------------------

// for (let i = 0; i < 100; i++) {
//    console.log(i); 
// }

// let object = {
//     name : "Kapil Singh",
//     "job code": 34423,
//     salary: 500,
// }
// for (const key in object) {
//     console.log(key)
// }

// for (const c of "Kapil") {
//     console.log(c);
// }

// let i=0;
// while(i<6){
//     console.log(i)
//     i++;
// }

// let i=10;
// do{
//     console.log(i)
//     i++;
// }while(i<6);

// functions: -----------------------------------------------------------------------------------------------

// function sum(a, b){
//     console.log(a+b)
//     return a+b
// }

// result = sum(2, 4)
// console.log("The sum fo these number: ", result)

// -----------------------------------------------------------------------------------------------
/* Creating a faulty calculater, which performs all the calculation wrong.
+ --> -
* --> +
- --> /
/ --> **
performs wrong calculation 10% of the time.
*/

// let random = Math.random()
// console.log(random)
// let a = prompt("Enter first number")
// let b = prompt("Enter second number")
// let c = prompt("Enter operation")

// let obj = {
//     "+": "-",
//     "*": "+",
//     "-": "/",
//     "/": "**",
// }

// if (random>0.1){
//     // Perform the correct calculation.
//     console.log(`The result is ${a} ${c} ${b}`)
//     alert(`The result is ${eval(`${a} ${c} ${b}`)}`)
// }
// else{
//     // performs wrong calcutaion.
//     c = obj[c]
//     console.log(`The result is ${a} ${c} ${b}`)
//     alert(`The result is ${eval(`${a} ${c} ${b}`)}`)
// }

// strings: -----------------------------------------------------------------------------------------------

// let a = "Kapil Singh";
// console.log(a[0]);
// console.log(a[1]);
// console.log(a[2]);

// console.log(a.length);
// console.log(a.toUpperCase());
// console.log(a.toLowerCase());

// let real_name = "Kapil";
// let friend = "Paras";

// console.log("His name is " + real_name + " and his friend name is " + friend );
// console.log(`His name is ${real_name} and his friend name is ${friend}`);               

// -----------------------------------------------------------------------------------------------

// let arr = [1, 2, 3, 4, 5, 6]
// console.log(arr);
// console.log(arr[2]);
// console.log(arr.length);
// console.log(arr.toString())
// console.log(arr.join("_"))
// console.log(arr.push(9))///
// console.log(arr.splice(1, 3, 222, 333))
// const gt3 = (e) =>{
//     if((e)>3){
//         return true
//     }
//     return false
// }
// console.log(arr.filter(gt3))

// const red = (a, b)=>{
//     return a*b
// }
// console.log(arr.reduce(red))


// -----------------------------------------------------------------------------------------------

let rand = Math.random()
let first, second, third;
// lets gernate the first word..
if (rand < 0.33) { frist = "Crazy"; } else if (rand < 0.66 && rand >= 0.33) {
    first = "Amazing";
}
else {
    first = "Fire";
}

// lets gernate the seocnd word..
rand = Math.random()
if (rand < 0.33) { second = "Engine"; } else if (rand < 0.66 && rand >= 0.33) {
    second = "Food";
}
else {
    second = "Garments";
}

// lets gernate the third word..
rand = Math.random()
if (rand < 0.33) { third = "Bros"; } else if (rand < 0.66 && rand >= 0.33) {
    third = "Limited";
}
else {
    third = "Hub";
}
console.log(`${first} ${second} ${third}`)

// -----------------------------------------------------------------------------------------------




