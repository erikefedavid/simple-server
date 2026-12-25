const express = require("express");

const app = express();
const port = Number(process.env.PORT) || 3000;

app.get("/home", (req, res) => {
  res.send("Welcome to the home page");
});

app.get("/contact-us", (req, res) => {
  res.send("Contact us");
});

app.get("/about", (req, res) => {
  res.send("about us");
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
