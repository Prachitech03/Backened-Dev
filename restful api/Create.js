const express = require("express");
const app = express();
app.use(express.json());

let authors = [
  { id: 1, name: "Aman" },
  { id: 2, name: "Riya" }
];

app.get("/authors", (req, res) => {
  res.json(authors);
});

app.get("/authors/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const author = authors.find(a => a.id === id);

  if (!author) {
    return res.status(404).send("Author not found");
  }

  res.json(author);
});

app.post("/authors", (req, res) => {
  const name = req.body.name;

  const newAuthor = {
    id: authors.length + 1,
    name: name
  };

  authors.push(newAuthor);
  res.json(newAuthor);
});

app.put("/authors/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const author = authors.find(a => a.id === id);

  if (!author) {
    return res.status(404).send("Author not found");
  }

  author.name = req.body.name;
  res.json(author);
});

app.delete("/authors/:id", (req, res) => {
  const id = parseInt(req.params.id);
  authors = authors.filter(a => a.id !== id);
  res.send("Author deleted");
});

app.listen(3000);
