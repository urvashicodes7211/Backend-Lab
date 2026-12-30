// Write a program that parses the given URL, Print protocol, hostname, pathname, 
// and query parameters separately.

const myUrl = new URL('https://example.com:8080/api/users?role=admin&active=true');

console.log(myUrl)
console.log("protocol : ",myUrl.protocol)
console.log("hostname : ",myUrl.hostname)
console.log("pathname : ",myUrl.pathname)
console.log("searchParams : ",myUrl.searchParams)
