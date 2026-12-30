// Create a program that appends the text into a file named output.txt. 

const fs = require("fs");

fs.appendFile("output.txt","hi",(err)=>{
    if(err){
        console.log("error!!",err.message);
    }
    console.log("File written successfully!");
})