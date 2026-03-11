const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const port = 5000;

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send(`
    <h2>Spam Detection</h2>
    <form method="POST" action="/predict">
      <input name="message" placeholder="Enter message"/>
      <button type="submit">Predict</button>
    </form>
  `);
});

app.post("/predict", (req, res) => {
  const msg = req.body.message;

  if (msg.includes("win") || msg.includes("prize")) {
    res.send("<h3>Spam Message</h3>");
  } else {
    res.send("<h3>Not Spam</h3>");
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});