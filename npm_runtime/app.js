const http = require("http");

const app = http.createServer((req, res) => {
  res.write("Hello");
  res.end();
});

app.listen(() => {
  console.log("server is runnig ");
});

console.log("Hello sir iam Tuhin ali How are ");
