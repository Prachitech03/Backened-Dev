import fs from "fs";
import readline from "readline";

const logFile = process.argv[2];

let stats = { ERROR: 0, WARN: 0, INFO: 0 };

const rl = readline.createInterface({
  input: fs.createReadStream(logFile),
  crlfDelay: Infinity
});

rl.on("line", (line) => {
  if (line.includes("ERROR")) stats.ERROR++;
  else if (line.includes("WARN")) stats.WARN++;
  else if (line.includes("INFO")) stats.INFO++;
});

rl.on("close", () => {
  console.log("Log Summary:");
  console.log(stats);
});
