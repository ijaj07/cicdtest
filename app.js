const http = require('http');
const { exec } = require('child_process');

// Create a simple web server
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('<h1>Hello, new file</h1>');
});

// Start the server on port 3000
server.listen(3000, () => {
  console.log('Server is running on port 3000.');
  console.log('Opening browser...');

  const url = 'http://localhost:3000';

  // Command to open the default web browser on Windows
  // (Since your operating system is Windows, we use the "start" command)
  exec(`start ${url}`);
});
