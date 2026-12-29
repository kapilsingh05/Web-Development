const express = require('express')
const app = express()

app.use((req, res, next) => {
  console.log("middleware chala");
  next();
})

app.get('/', (req, res) => {
  res.send('Hello World of coding')
})

app.get('/user', (req, res) => {
  res.send("Hello this is the page of user page");
})

app.get('/about', (req, res) => {
  return next(new Error("Not implemented"));
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Somthing broke!');
})

app.listen(3000);