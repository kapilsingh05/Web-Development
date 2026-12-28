// const http = require('http');

// const server = http.createServer((req, res) => {
//   console.log(req);
//   process.exit();
// });

// // server.listen(3000);

// const PORT = 3000;
// server.listen(PORT, () => {
//   console.log(`server listen at http://localhost:${PORT}`)
// });

// -----------------------------------------------------------

// const http = require('http');

// const server = http.createServer((req, res) => {
//   console.log(req.url, req.method, req.headers);
//   res.setHeader('Content-Type', 'text/html');
//   res.write('<html>');
//   res.write('<head><title>Complete Coding</title></head>');
//   res.write('<body><h1>Node Class</h1></body>');
//   res.write('</html>');
//   res.end();
//   // process.exit();
// });

// // server.listen(3000);

// const PORT = 3000;
// server.listen(PORT, () => {
//   console.log(`server listen at http://localhost:${PORT}`)
// });

// --------------------------------------------------------

const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Complete Coding</title></head>");
    res.write("<body><h1>Enter your details:</h1>");
    res.write('<form action="/submit-details" method="POST">');
    res.write('<input type = "text" name = "username" placeholder="Enter your name"> <br>');
    res.write('<label for="male">Male</label>');
    res.write('<input type = "radio" id="male" name="gender" value="male" />');
    res.write('<label for="female">Female</label>');
    res.write('<input type = "radio" id="female" name="gender" value="male" />');
    res.write('<br> <input type ="submit" value="Submit">');
    res.write('</form>');
    res.write("</body>");
    res.write("</html>");
    return res.end();
  }
  else{
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Complete Coding</title></head>");
    res.write("<body><h1>Node Class</h1></body>");
    res.write("</html>");
    res.end();
  } 
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`server listen at http://localhost:${PORT}`);
});
