// console.log("Hello World!");

// let student = {
//     name : "Kapil Singh",
//     age : 21,
//     marks : 93.23
// };
// console.log(student);

// const post = {
//     username : "@kapilsingh",
//     content : "This is my #firstPost",
//     likes : 150,
//     reposts : 5,
//     tags : ["@apnacollege", "@delta"]
// }

// const classInfo ={
//     Kapil:{
//         grade: "A+",
//         city: "Bulandshahr",
//         gender: "Male"
//     },
//     paras:{
//         grade: "A",
//         city: "champavat",
//         gender: "Female"
//     },
//     Anubhav:{
//         grade: "B+",
//         city: "Bulandshahr",
//         gender: "Male&Female"
//     }

// }

// Guessing Game --------------------------------------------------------------------

const max = prompt("Enter the Max number");
const random = Math.floor(Math.random() * max) + 1;
let guess = prompt("Guess the number");

while(true){
    if(guess == "quit"){
        console.log("user quit");
        break;
    }
    
    if(guess == random){
        console.log("you are right! congrats!! random number was : ", random);
        break;
    }
    else if (guess < random){
        guess = prompt("Your guess was SMALL. please try again!");

    }
    else{
        guess = prompt("Your guess was LARGE. Please try again!!");
    }
}