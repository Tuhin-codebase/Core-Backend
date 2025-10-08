const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.write(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Practise Set</title>
    </head>
    <body>
        <nav>
            <ul style="display: flex ; justify-content: center; align-items: center; gap: 20px;" >
                <li><a href="/home" style="text-decoration: none; font-size: 20px; font-weight: bold;" >Home</a></li>
                <li><a href="/men" style="text-decoration: none; font-size: 20px; font-weight: bold;" >Men</a></li>
                <li><a href="/women" style="text-decoration: none; font-size: 20px; font-weight: bold;" >Women</a></li>
                <li><a href="/kids" style="text-decoration: none; font-size: 20px; font-weight: bold;" >Kids</a></li>
                <li><a href="cart" style="text-decoration: none; font-size: 20px; font-weight: bold;" >Cart</a></li>
            </ul>
        </nav>
    </body>
  </html>
`);
    return res.end();
  } else if (req.url == "/home") {
    res.write(`
      <h1> Welcome To Home page </h1>
      `);
    return res.end();
  } else if (req.url == "/men") {
    res.write(`
      <h1> Welcome To mane page </h1>
      `);
    return res.end();
  } else if (req.url == "/women") {
    res.write(`
      <h1> Welcome To women page </h1>
      `);
    return res.end();
  } else if (req.url == "/kids") {
    res.write(`
      <h1> Welcome To kids page </h1>
      `);
    return res.end();
  } else if (req.url == "/cart") {
    res.write(`
      <h1> Welcome To cart page </h1>
      `);
    return res.end();
  }
});

const port = 3000;
server.listen(port, () => {
  console.log(`Hello i am http server${port} `);
});
