// practise set two

// external import
const express = require("express");

//internal import
const contactUs = require("./src/contactUs");
// created app server
const app = express();

const meddlewareOne = (req, res, next) => {
  console.log(req.method, req.url);
  next();
};

const meddlewareTwo = (req, res, next) => {
  console.log(req.method, req.url);
  next();
};

app.use(meddlewareOne);
app.use(meddlewareTwo);
app.use("/contact_us", contactUs);

app.post("/contact_user", (req, res) => {
  console.log(req.body, "Hello m,");
  res.status(200).json({
    message: "Hello User i am server!",
  });
});

// default Route
app.get("/", (req, res) => {
  res.send("<h1> Hello Practise set Two </h1>");
});

let port = 3000;
app.listen(port, () => {
  console.log("server is Running!" + port);
});
