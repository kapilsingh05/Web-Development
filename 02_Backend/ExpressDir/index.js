const express = require("express");
const app = express();

let port = 8080;

app.listen(port, () => {
    console.log(`app is listening on port ${port}`);
});

// app.get("/:username", (req, res) => {
//     console.log(req.params);
//     console.log(req.query);
//     res.send("You contacted root path");
// });

app.get("/search", (req, res) => {
    let { q } = req.query;
    if(!q) {
        return res.send("No search query provided");
    }
    res.send(`You searched for ${q}`);
});

app.get("/:username/:id", (req, res) => {
    let { username, id } = req.params;
    res.send(`<h1>Hello ${username} your id is ${id}</h1>`);
});

app.get("/", (req, res) => {
    res.send("You contacted to root path");
});

// app.get("/search", (req, res) => {
//     res.send("You contacted to search page path");
// });

app.get("/help", (req, res) => {
    res.send("You contacted to help page path");
});

app.post("/", (req, res) => {
    res.send("you sent a post request to root");
});

app.use((req, res) => {
    res.send("this path does not exist");
});

// app.use((req, res) => {
//     res.status(404).send("This path does not exist");
// });

// app.use((req, res) => {
//     console.log("requrest recived");
//     // res.send("This is the first response");
//     let code = "<h1>Fruits</h1><ul><li>apple</li><li>Mango</li><li>banana</li></ul>"
//     res.send(code);
// });


