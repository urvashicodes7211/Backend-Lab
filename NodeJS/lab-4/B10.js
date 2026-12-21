// 10. Write a Node.js program that prints: 
// ● Number of CPU cores 
// ● Model name of each core 
// ● Network interface details

const os = require("os");

const cores = os.cpus();
console.log("Total CPU Cores:", cores.length);

cores.forEach((core, index) => {
  console.log(`Core ${index + 1} Model: ${core.model}`);
});

console.log("Network Interfaces:", os.networkInterfaces());
