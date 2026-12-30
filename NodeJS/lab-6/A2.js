// Use fs.readFileSync() to read info.txt and print the content, Compare execution 
// with the asynchronous version. 

const fs = require("fs");

try{
    const data = fs.readFileSync("info.txt","utf-8");
    console.log(data);
}catch(err){
    console.log("error!!",err.message);
}