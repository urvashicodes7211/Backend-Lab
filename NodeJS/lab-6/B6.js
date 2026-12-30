// Write a program that creates a folder named my-data using fs.mkdir(). If the 
// folder already exists, show an appropriate message.

const fs = require("fs");

fs.mkdir("my-data",(err)=>{
    if(err){
        if(err.code == "EEXIST"){
            console.log("my-data folder alrady exist.")
        }else{
            console.log("error!!",err.message);
        }
        return;
    }
    console.log("folder creatated");
})