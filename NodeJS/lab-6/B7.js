// Write a program to list all files in a folder called documents/ using fs.readdir() 
// and print the file names one by one. 

const fs = require("fs");

fs.readdir("documents",(err,files)=>{
    if(err){
        console.log(err.message);
    }
    files.forEach((fileName, index) => {
    console.log(`${index + 1}. ${fileName}`);
  });
})