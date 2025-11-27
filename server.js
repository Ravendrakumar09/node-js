const http = require('http');

http.createServer((req, res) => {
    res.write('<h1>Hi I am a server and I am running on port 4800</h1>');
    res.end('Hello World!');
}).listen(4800);
