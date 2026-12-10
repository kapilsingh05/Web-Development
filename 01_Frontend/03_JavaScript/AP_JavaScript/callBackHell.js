// h1 = document.querySelector("h1");

// function changeColor(color, delay) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             h1.style.color = color;
//             resolve("color change");
//         }, delay);
//     });
// };

// changeColor("red", 2000)
//     .then(() => {
//         console.log("red color was completed");
//         return changeColor("orange", 2000)
//     })
//     .then(() => {
//         console.log("orange color was completed");
//         return changeColor("yellow", 2000)
//     })
//     .then(() => {
//         console.log("blue color was completed");
//         return changeColor("brown", 2000)
//     })
//     .then(() => {
//         console.log("brown color was completed");

//     })
//     .catch(() => {
//         console.log("code was failed");
//     })


let url = "https://catfact.ninja/fact";

async function getFacts() {
    try {
        let res = await fetch(url);
        let data = await res.json();
        console.log(data.fact);

        let res2 = await fetch(url);
        let data2 = await res2.json();
        console.log(data2.fact);
    } catch (e) {
        console.log("error - ", e);
    }
}