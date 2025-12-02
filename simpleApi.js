const http = require('http');

const userData = [
    {
        name: 'John',
        age: 20,
        email: 'john@example.com'
    },
    {
        name: 'Jane',
        age: 21,
        email: 'jane@example.com'
    },
    {
        name: 'Jim',
        age: 22,
        email: 'jim@example.com'
    }
]
http.createServer((req, res) =>{
    res.setHeader('Content-Type', 'application/json');
    res.write(JSON.stringify(userData));
    res.end();
}).listen(4800);