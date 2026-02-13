const express = require("express");
const app = express();

let books = [
  { id: 1, title: "Book A", author: "John", year: 2020 },
  { id: 2, title: "Book B", author: "Sam", year: 2021 },
  { id: 3, title: "Book C", author: "Alex", year: 2019 },
  { id: 4, title: "Book D", author: "John", year: 2022 },
  { id: 5, title: "Book E", author: "Max", year: 2018 }
];

app.get("/books", (req, res) => {
  let page = parseInt(req.query.page);
  let limit = parseInt(req.query.limit);

  if (!page) page = 1;
  if (!limit) limit = 2;

  const start = (page - 1) * limit;
  const end = start + limit;

  const paginatedBooks = books.slice(start, end);

  res.json(paginatedBooks);
});

app.listen(3000);
