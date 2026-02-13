const express = require("express");
const path = require("path");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));

let posts = [
  { id: 1, title: "First Post", content: "This is first blog post" },
  { id: 2, title: "Second Post", content: "This is second blog post" }
];

app.get("/posts", (req, res) => {
  res.render("index", { posts: posts });
});

app.get("/posts/new", (req, res) => {
  res.render("new");
});

app.post("/posts", (req, res) => {
  const title = req.body.title;
  const content = req.body.content;

  const newPost = {
    id: posts.length + 1,
    title: title,
    content: content
  };

  posts.push(newPost);
  res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find(p => p.id === id);

  if (post) {
    res.render("show", { post: post });
  } else {
    res.send("Post not found");
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
