// Write a program that prints how long the system has been running (uptime) in 
// seconds and in hours.

const os = require("os");
const seconds = os.uptime();
const hours = (seconds / 3600).toFixed(2);
console.log(`Uptime: ${seconds} seconds (${hours} hours)`);