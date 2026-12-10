// let btns = document.querySelectorAll("button");

// // function sayHello() {
// //     alert("Hello!");
// // };

// // btns.onclick = sayHello;

// for(btn of btns){
//     btn.onclick = sayHello;
//     btn.onmouseenter = function (){
//         console.log("You enter a button");
//     };
//     console.dir(btn);
// }

// function sayHello(){
//     alert("hello!");
// }

// let btn = document.querySelector("button");

// btn.addEventListener("click", function(){
//     let h3 = document.querySelector("h3");
//     let randomColor = getRandomColor();
//     h3.innerText = randomColor;

//     let div = document.querySelector("div");
//     div.style.backgroundColor = randomColor;

//     console.log("color updated");

// });

//  function getRandomColor(){
//     let red = Math.floor(Math.random()*255);
//     let green = Math.floor(Math.random()*255);
//     let blue = Math.floor(Math.random()*255);

//     let color = `rgb(${red}, ${green}, ${blue})`;
//     return color;
//  }

// --------------------------------form------------------------------------

// let form = document.querySelector("form");
// form.addEventListener("submit", function(event){
//     event.preventDefault();

//     // let inp = document.querySelector("input");
//     let user = document.querySelector("#user");
//     let password = document.querySelector("#password");
//     console.log(user.value);
//     console.log(password.value);
// })
// ---------------------------------------------------------------------------------

let button = document.querySelector("button");

button.addEventListener("click", function () {
    // let button = document.querySelector("button");
    button.style.backgroundColor = "green";
})

 