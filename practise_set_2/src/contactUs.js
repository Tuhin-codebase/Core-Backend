// this contactUs.js file in this practise set

const contactUs = (req, res) => {
  res.send(
    `
   <!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>practise set two</title>
  </head>
  <body>
    <form action="/contact_user" method="post" >
      <label for="name">Enter Name</label> <br />
      <input type="tel" name="name id="name" placeholder="Name!"><br /><br />
      <label for="email">Enter Email: </label> <br />
      <input type="email" name="email" id="email" />
      <button type="submit">submit</button>
    </form>
  </body>
</html>
    `
  );
};

module.exports = contactUs;
