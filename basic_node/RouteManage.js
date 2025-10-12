// const { result, WelcomeFrom, sumfrom } = require("./handleReq");

const RouteManage = (req, res) => {
  req.on("data", (chunk) => {
    console.log(chunk);
  });
  req.on("end", () => {
    console.log("end");
  });
  res.setHeader("Content-Type", "text/html");
  res.write(
    `
    <!DOCTYPE html>
<html lang="en">
  <head>
    <title>Practise Set</title>
  </head>
  <body>
    <form method="post">
      <label for="frist"
        >Enter Your Tow Number. that Number you watn to Adision</label
      >
      <input type="number" name="number" id="frist" />
      <input type="number" name="number" id="frist" />
      <button type="submit" >submit</button>
    </form>
  </body>
</html>
    `
  );
};

module.exports = RouteManage;
