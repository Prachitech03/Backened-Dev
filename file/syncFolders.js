import fs from "fs";
import path from "path";

const [,, src, dest] = process.argv;

if (!fs.existsSync(dest)) {
  fs.mkdirSync(dest);
}

const srcFiles = fs.readdirSync(src);

srcFiles.forEach(file => {
  const srcPath = path.join(src, file);
  const destPath = path.join(dest, file);

  try {
    if (!fs.existsSync(destPath)) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Copied: ${file}`);
    }
  } catch (err) {
    console.error(`Error copying ${file}:`, err.message);
  }
});
cd