const http = require("http");
const RouteManage = require("./RouteManage");

const server = http.createServer(RouteManage);

const port = 3000;
server.listen(port, () => {
  console.log(`Hello i am http server${port} `);
});
