// Create a new URL object with base, then append pathname and query, also print 
// the final URL. 

const constructedUrl = new URL('/relative/path', 'https://example.com');
constructedUrl.searchParams.append('color','blue');
final_url = constructedUrl.toString();
console.log("final URl : ",final_url)