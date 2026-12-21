// Write a program that checks whether the given path is absolute or relative paths.

const path = require("path");
console.log(path.isAbsolute("BEWT/lab_manual.pdf"));
console.log(path.isAbsolute("C:/Users/Urvashi/Downloads/sem-4/BEWT/lab_manual.pdf"));
