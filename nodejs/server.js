const express = require("express");
const app = express();
app.use(express.json());

let todos = [];

// CREATE
app.post("/todos", (req, res) => {
  const todo = { id: Date.now(), text: req.body.text };
  todos.push(todo);
  res.json(todo);
});

// READ
app.get("/todos", (req, res) => {
  res.json(todos);
});

// UPDATE
app.put("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  todos = todos.map(t => 
    t.id === id ? { ...t, text: req.body.text } : t
  );
  res.send("Updated");
});

// DELETE
app.delete("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  todos = todos.filter(t => t.id !== id);
  res.send("Deleted");
});

app.listen(3000, () => console.log("Server running on 3000"));
