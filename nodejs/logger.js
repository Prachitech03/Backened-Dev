const os = require("os");
const fs = require("fs");

setInterval(() => {
  const info = `
Time: ${new Date()}
Platform: ${os.platform()}
CPU: ${os.cpus().length}
Free Memory: ${os.freemem()}
-----------------------
`;

  fs.appendFile("system.log", info, (err) => {
    if (err) console.log(err);
  });

}, 5000);
