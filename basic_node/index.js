const http = require("http");

const server = http.createServer((req, res) => {
  let value = [];
  req.on("data", (c) => {
    value.push(c);
  });
  req.on("end", () => {
    const fullBody = Buffer.concat(value).toString();
    const params = new URLSearchParams(fullBody);
    const fromObject = Object.fromEntries(params);
    // for (const [key, value] in params.entries()) {
    //   fromObject[key] = value;
    // }

    console.log(fromObject);
  });
  res.setHeader("Content-Type", "text/html");
  res.write(`
      <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Practise Set</title>
    </head>
    <body>
      <form method="post">
        <label for="userName">Enter Your Name</label>
        <input type="text" name="userName" id="userName" />
        <label for="password">Password</label>
        <input
          type="password"
          name="passowrd"
          id="password"
          placeholder="password"
        />
        <input type="radio" name="gender" value="male" id="gender" />
        <input type="radio" name="gender" value="Female" id="gender" />
        <button type="submit">Submit</button>
      </form>
    </body>
  </html>

    `);
  res.end();
});

const port = 3000;
server.listen(port, () => {
  console.log(`Hello i am http server${port} `);
});
