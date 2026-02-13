const express = require("express");
const app = express();
app.use(express.json());

let books = [
  { id: 1, title: "Node Basics", author: "Aman", year: 2022 },
  { id: 2, title: "JS Guide", author: "Riya", year: 2021 },
  { id: 3, title: "Express Book", author: "Aman", year: 2023 }
];

let authors = [
  { id: 1, name: "Aman" },
  { id: 2, name: "Riya" }
];

function validateYear(req, res, next) {
  const year = req.body.year;
  if (year !== undefined) {
    if (typeof year !== "number" || year < 1900 || year > 2100) {
      return res.status(400).json({ message: "Invalid year" });
    }
  }
  next();
}

app.get("/books", (req, res) => {
  let result = [...books];
  const { author, year, page = 1, limit = 10 } = req.query;

  if (author) {
    result = result.filter(b => b.author.toLowerCase() === author.toLowerCase());
  }

  if (year) {
    result = result.filter(b => b.year == year);
  }

  const start = (page - 1) * limit;
  const end = start + Number(limit);
  const paginated = result.slice(start, end);

  res.json(paginated);
});

app.post("/books", validateYear, (req, res) => {
  const { title, author, year } = req.body;

  const newBook = {
    id: books.length + 1,
    title,
    author,
    year
  };

  books.push(newBook);
  res.json(newBook);
});

app.get("/books/search", (req, res) => {
  const { title } = req.query;

  if (!title) {
    return res.json([]);
  }

  const result = books.filter(b =>
    b.title.toLowerCase().includes(title.toLowerCase())
  );

  res.json(result);
});

app.get("/authors", (req, res) => {
  res.json(authors);
});

app.get("/authors/:id", (req, res) => {
  const author = authors.find(a => a.id == req.params.id);
  if (!author) return res.status(404).send("Not found");
  res.json(author);
});

app.post("/authors", (req, res) => {
  const { name } = req.body;

  const newAuthor = {
    id: authors.length + 1,
    name
  };

  authors.push(newAuthor);
  res.json(newAuthor);
});

app.put("/authors/:id", (req, res) => {
  const author = authors.find(a => a.id == req.params.id);
  if (!author) return res.status(404).send("Not found");

  author.name = req.body.name;
  res.json(author);
});

app.delete("/authors/:id", (req, res) => {
  authors = authors.filter(a => a.id != req.params.id);
  res.send("Deleted");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
