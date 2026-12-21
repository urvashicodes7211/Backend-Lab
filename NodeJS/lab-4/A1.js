// Write a Node.js program that prints the directory name, file name, file extension, 
// and full path of the code file. 
const path = require("path");

console.log("Current Folder:", __dirname);
console.log("Current File:", __filename);

const file = "C:/Users/Urvashi/Downloads/sem-4/BEWT/lab_manual.pdf"

console.log("Directory:", path.dirname(file));   
console.log("File Name:", path.basename(file));  
console.log("Extension:", path.extname(file));

