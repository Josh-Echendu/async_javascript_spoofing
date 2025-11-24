const text = "this is a file created in memory.";

//Blob = raw data stored in memory
const blob = new Blob([text], { type: 'text/plain' });

//URL.createObjectURL(blob) = a temporary URL handle to that data
const url = URL.createObjectURL(blob);

console.log(url); // blob:<origin>/<unique-identifier>

const link = document.createElement('a');
link.href = url;
link.download = 'example.txt';
link.textContent = 'Download example.txt';

document.body.appendChild(link);




jscode = `console.log("joshua");` //'console.log("joshua");'

const newblob = new Blob([jscode], { type: 'application/javascript' }); // Blob {size: 22, type: 'application/javascript'}

url = URL.createObjectURL(newblob)
console.log(url) //'blob:https://gemini.google.com/b999f894-42b2-41ca-a36e-a464ffce2543'
