const fs = require("fs");

// read file
fs.readFile("input.txt", "utf8", (err, data) => {
  if (err) {
    console.log("Error reading file");
    return;
  }

  // count words
  const words = data.trim().split(/\s+/).length;

  // write result
  fs.writeFile("output.txt", `Word count: ${words}`, (err) => {
    if (err) {
      console.log("Error writing file");
      return;
    }
    console.log("Word count written to output.txt");
  });
});
