// Write a program that prints: 
// ● Operating system name 
// ● Release version 
// ● Platform 
// ● Architecture 

const os = require("os");

console.log("OS Name:", os.type());
console.log("Release:", os.release());
console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());