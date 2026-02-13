const express = require("express");
const app = express();

const users = [
  { id: 1, name: "Prachi" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Priya" },
  { id: 4, name: "Amit" }
];

app.get("/users", (req, res) => {
  const nameQuery = req.query.name;

  if (!nameQuery) {
    return res.send(users);
  }

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(nameQuery.toLowerCase())
  );

  res.send(filteredUsers);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

