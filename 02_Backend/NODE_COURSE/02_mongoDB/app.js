const express = require('express');
const app = express();

const userModel = require('./usermodel');

app.get('/', (req, res) => {
  res.send("hey");
})

app.get('/create', async (req, res) => {
  let createduser = await userModel.create({
    name: "Kapil",
    email: "kapil123@gmail.com",
    username: "kapil123"
  })
  res.send(createduser);
})

app.get('/update', async (req, res) => {
  let updateduser = await userModel.findOneAndUpdate(
    { username: "kapil123" },
    { name: "Kapil Singh" },
    { returnDocument: "after" }
  );
  res.send(updateduser);
});

app.get("/read", async (req, res) => {
  let users = await userModel.find({username: "kapil123"});
  res.send(users);
});

app.get("/delete", async (req, res) => {
  let users = await userModel.findOneAndDelete({username: "kapil123"});
  res.send(users);
})

app.listen(3000);