// Write a program that prints the total memory and free memory in GB

const os = require("os");
const bytesToGB = (bytes) => (bytes / (1024 ** 3)).toFixed(2);
console.log(`Total RAM: ${bytesToGB(os.totalmem())} GB`);
console.log(`Free RAM:  ${bytesToGB(os.freemem())} GB`);