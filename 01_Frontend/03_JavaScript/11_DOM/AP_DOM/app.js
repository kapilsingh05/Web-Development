//  let smallImages = document.getElementsByClassName("oldImg");
//  for(let i = 0; i<smallImages.length; i++){
//     smallImages[i].src = "assets/spiderman_img.png";
//     console.log(`value of image no. ${i} is changed.`);
//  }

//  Add the following elements to the container using only JavaScript and the DOM methods. 
// i. a<p> with red text that says "hey I'm red!"
// ii. an<h3> with blue text that says "I'm a blue h3!"
// iii. a<div> with a black border and pink background color with the following elemtents inside of it:
//      another <h1> that says "I'm in a div"
//      a<p> that says "ME TOO"

let para1 = document.createElement('p');
para1.innerText = "Hey I'm red!";
document.querySelector("body").append(para1);
para1.classList.add("red");

let h3 = document.createElement("h3");
h3.innerText = "I'm a blue h3!";
document.querySelector("body").append(h3);
h3.classList.add("blue");

let div = document.createElement("div");
let h1 = document.createElement("h1");
let par2 = document.createElement("p");
h1.innerText = "I'm in a div";
par2.innerText = "ME TOO";

div.append(h1);
div.append(par2);
div.classList.add("jsBox");
document.querySelector("body").append(div);

// Q.1 Create a new input and button element on the page using JavaScript only. Set the text of button of "click me";

let button = document.createElement("button");
let input = document.createElement("input");
button.innerText = "Click me";
document.querySelector("body").append(input);
document.querySelector("body").append(button);

// Q.2 Add following attributes to the element:
// -Change placeholder value of input to "username"
// -Change the id of button to "btn"

button.setAttribute("id", "btn");
input.setAttribute("placeholder", "username");

// Q.3 Access the btn using the querySelector and button id. change the button background color to blue and text color to white.
let btn = document.querySelector("#btn");
btn.classList.add("jsbtn");
// button.classList.add("jsbtn");

// Q.4 Create and h1 element on the page and set its text to "DOM Practice" underlined. Change its color to purple.

let hh1 = document.createElement("h1");
hh1.innerHTML = "<u>DOM Practice</u>";
document.querySelector("body").append(hh1);
hh1.classList.add("hh1");

// Q.5 Create a p tag on the page and set its text to "Apna College Delta Prctce", where Delta is bold.

let par3 = document.createElement("p");
par3.innerHTML = "Apna college<b> Delta </b>Practice";
document.querySelector("body").append(par3); 