const express = require("express");
const app = express();
app.use(express.json());

function validateYear(req, res, next) {
  const year = req.body.year;

  if (year === undefined) {
    return res.status(400).json({ message: "Year required" });
  }

  if (typeof year !== "number") {
    return res.status(400).json({ message: "Year must be number" });
  }

  if (year < 1900 || year > 2100) {
    return res.status(400).json({ message: "Year out of range" });
  }

  next();
}

app.post("/books", validateYear, (req, res) => {
  res.send("Book added");
});

app.listen(3000);
