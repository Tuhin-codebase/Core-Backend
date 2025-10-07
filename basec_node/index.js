// console.log("Hello node.js i am Tuhin ali ");
// const fs = require("fs");
// function init() {
//   fs.writeFile("output.txt", "Hello i am output.txt file ", (err) => {
//     console.log(err);
//   });
// }

// init();

const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url == "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>server </title> </head>");
    res.write(`
    <body> 
    <form action="/submit/deteles" method="post"  >
    <h1>Enter Your information </h1>
    <input type="text" name="userName" placeholder="Enter Your Name" />
    <input type="email" name="userEamil" placeholder="Email" />
    <input type="password" name="userPassword" placeholder="password" />
    <input type="radio" name="gender" value"male"  />
    <input type="radio" name="gender" value"Female"  />
    <input type="submit" value="submit" />
    <i
    </form> 
    </body>`);
    res.write("</html>");
    res.end();
  } else if (req.url == "/submit/deteles") {
    res.setHeader("location", "/");
    res.end();
  }
});

const port = 3000;
server.listen(port, () => {
  console.log(`Hello i am http server${port} `);
});
