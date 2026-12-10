console.log("Hello world");

import fs from "fs"; 
fs.writeFile("Output.txt", "Writing File", (err) => {
  if (err){
    console.log("Error occured");
  }
  else{
   console.log("file written successfull");
  }
});

console.log("hello to all world!");