// Create a hello world webapp using “http” core module in NodeJS.

const http = require("http");

const server = http.createServer((req,res)=>{
    res.setHeader('Content-Type', 'text/plain');
    res.write("Hello world");
    res.end()
})

server.listen(5173,()=>{
    console.log('server started @5173');
})