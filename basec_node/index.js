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
  res.write("Hello sir ");
  res.end();
});

const port = 3000;
server.listen(port, () => {
  console.log(`Hello i am http server${port} `);
});
