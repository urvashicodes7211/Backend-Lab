// Write a program that uses child_process.spawn() to run the command to print 
// files and folders of current directory.

const child_process = require('child_process');

const child = child_process.spawn('cmd',['/c','dir'],{shell:true});

child.stdout.on('data', (data) => {
  console.log(`Output:\n${data.toString()}`);
});

child.stderr.on('data', (data) => {
  console.error(`Error:\n${data.toString()}`);
});

child.on('close', (code) => {
  console.log(`Process exited with code ${code}`);
});