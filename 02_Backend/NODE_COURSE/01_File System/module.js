const fs = require('fs');


// -------------------------------------------------------------
// 01. creating the file.

// fs.writeFileSync("dummy", "Now it is next line using append function");

// fs.writeFile("dummy2.txt", "Noe it is the next ling using the append function", function(err){
  //   if(err) console.error(err);
  //   else console.log("done");
  // });


  // -------------------------------------------------------------
// 02. rewriting in a file.

// fs.appendFileSync("dummy", "Now it is next line using append function");

// fs.appendFile("dummy2.txt", "Noe it is the next ling using the append function", function(err){
  //   if(err) console.error(err);
  //   else console.log("done");
  // });
  

// -------------------------------------------------------------
// 03. deleting a file

// fs.unlinkSync("dummy2.txt");

// fs.unlinkFile("dummy2.txt", "Noe it is the next ling using the append function", function(err){
  //   if(err) console.error(err);
  //   else console.log("done");
  // });


// -------------------------------------------------------------
// 04. copying a file in a folder.
 
// fs.copyFile("hello.txt", "./copy/chacha.txt", function(err){
//   if(err) console.error(err);
//   else console.log("done");
// });


// -------------------------------------------------------------
// 05. deleteing a folder.

fs.rm("./copy", {recursive:true}, function(err){
  if(err) console.error(err);
  else console.log("removed");
})

// -------------------------------------------------------------
// -------------------------------------------------------------
// -------------------------------------------------------------
// -------------------------------------------------------------
// -------------------------------------------------------------
// -------------------------------------------------------------
// -------------------------------------------------------------