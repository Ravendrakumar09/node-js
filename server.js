const http = require('http'); //This a built in module in node.js used to create a server.


// const age = 23;
// http.createServer((req, res) => {
//     res.setHeader('Content-Type', 'text/html');
    // res.write(`
    //     <html>
    //         <head>
    //             <title>My Server</title>
    //         </head>
    //         <body>
    //             <h1>Hi I am a server and I am running on port 4800</h1>
    //             <p>This is a paragraph</p>
    //             <p>My age is ${age}</p>
    //             <p>${new Date().toLocaleTimeString()}</p>
    //         </body>
    //     </html>
    // `);
    // }).listen(4800);
    
    // This is for routing in node.js
    http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html');
    if(req.url === '/') {
        res.write(`<h1>Home Page</h1>`)
    }
    else if(req.url === '/about') {
        res.write(`<h1>About Page</h1>`)
    }
    else if(req.url === '/contact') {
        res.write(`<h1>Contact Page</h1>`)
    }
    else {
        res.write(`<h1>404 Page Not Found</h1>c`)
    }
    res.end();

}).listen(4800);
