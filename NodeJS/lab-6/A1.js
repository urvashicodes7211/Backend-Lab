// Write a Node.js program that uses fs.readFile() to read a file named data.txt 
// asynchronously and print its content on the console. 

const fs = require("fs");

fs.readFile("data.txt","utf-8",(err,data)=>{
    if(err){
        console.log("error!!",err.message);
        return;
    }else{
        console.log(data);
    }
})