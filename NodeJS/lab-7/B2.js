// Create a webapp with 5 pages like about, contact etc.. using “http” core module 
// in NodeJS. 

const http = require("http");

const server = http.createServer((req,res)=>{
    res.setHeader('Content-Type', 'text/html');

    if(req.url == "/home"){
        res.statusCode = 200;
        res.write('<h1>This is home page</h1>');
    }else if(req.url == "/about"){
        res.statusCode = 200;
        res.write('<h1>This is about page</h1>');
    }else if(req.url == "/contact"){
        res.statusCode = 200;
        res.write('<h1>This is contact page</h1>');
    }else if(req.url == "/login"){
        res.statusCode = 200;
        res.write('<h1>This is login page</h1>');
    }else if(req.url == "/feedback"){
        res.statusCode = 200;
        res.write('<h1>This is feedback page</h1>');
    }else{
        res.statusCode = 404;
        res.write("Page not found");
    }
    res.end();
})

server.listen(5173,()=>{
    console.log('server started @5173');
})
