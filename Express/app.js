// core nodeJs
// const http = require("http");

// const server = http.createServer((req , res) => {
//     console.log("Hello app.js server");
//     res.write("Hello");
//     res.end();
// });

const express = require("express");

const server = express();
// meddlewre one
const meddleware = (req, res, next) => {
  console.log("this is a first meddleware");
  next();
};

// meddleware Tow
const meddlewareOne = (req, res, next) => {
  console.log("this is a first meddleware");
  res.send("Hello sir ");
};

server.use("/one", meddleware);
server.use("/two", meddlewareOne);
const port = 3000;

server.get("/", (req, res) => {
  res.send(`
        <h1>Welcome to complete Coding </h1>
    `);
});

server.listen(port, () => {
  console.log(`server is Runnig is ${port} port`);
});
