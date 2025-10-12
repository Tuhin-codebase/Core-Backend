const result = (req, res) => {
  req.on("data", (chunk) => {
    console.log(chunk);
  });
  req.on("end", () => {
    console.log("end");
  });
  res.write("Your sum is ");
  res.end();
};

const sumfrom = (req, res) => {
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
      <input type="number" name="one" id="frist" />
      <input type="number" name="tow" id="frist" />
      <button type="submit"> <a href="/result" > Sum </a> </button>
    </form>
  </body>
</html>

    `
  );
  res.end();
};

const WelcomeFrom = (req, res) => {
  res.write(
    `<h1> Welcome to our page </h1> <br /> <button><a href='/calculater'>Calculater </a> </button>`
  );
  res.end();
};

module.exports = {
  sumfrom,
  WelcomeFrom,
  result,
};
