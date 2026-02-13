const express = require("express");
const app = express();

let books = [
  { id: 1, title: "Node Basics", author: "Aman" },
  { id: 2, title: "JavaScript Guide", author: "Riya" },
  { id: 3, title: "Express Handbook", author: "Aman" },
  { id: 4, title: "React Start", author: "Kunal" }
];

app.get("/books/search", (req, res) => {
  const query = req.query.title;

  if (!query) {
    return res.json([]);
  }

  const result = books.filter(b =>
    b.title.toLowerCase().includes(query.toLowerCase())
  );

  res.json(result);
});

app.listen(3000);
