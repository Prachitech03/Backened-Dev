const express = require("express");
const path = require("path");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static("public"));

app.get("/gallery", (req, res) => {
  const photos = [
    "images/img1.jpg",
    "images/img2.jpg",
    "images/img3.jpg"
  ];

  res.render("gallery", { photos: photos });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
