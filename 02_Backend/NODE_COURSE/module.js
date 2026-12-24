const fs = require('fs');
const os = require('os');

const {log, warn} = require('console');

fs.writeFileSync("dummy.txt", "It is the dummy file for the testing only");

console.log(os.platform());

console.log("abc");
console.log(process.cwd);
console.warn(process.pid);

log("custum log")
warn("custom log")