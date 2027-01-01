// Create a webapp in NodeJS which reads files like about.txt, contact.txt and 
// display it using http core module

const http = require("http");
const fs = require("fs");

const server = http.createServer((req,res)=>{
    res.setHeader('Content-Type', 'text/plain');

    if(req.url == "/home"){
        res.statusCode = 200;
        res.write("This is home page");
        req.end();
    }else if(req.url == "/contact"){
        res.statusCode = 200;
        try{
            const data = fs.readFileSync("contact.txt","utf-8");
            res.write(data);
        }catch(err){
            res.statusCode = 500;
            res.write("error!!",err.message);
        }
        res.end();
    }else if(req.url == '/about'){
        fs.readFile('about.txt','utf8',(err,data)=>{
            if(err){
                res.statusCode = 500;
                res.write('Error occurred while reading contact.txt');
                console.log(`Error is: ${err}`);
            }else{
                res.statusCode = 200;
                res.write(data);
            }
            res.end();
        });
    }else{
        res.statusCode = 404;
        res.write("Page not found");
        res.end();
    }
})

server.listen(5173,()=>{
    console.log('server started @5173');
})