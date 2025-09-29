import fs  from 'fs';
// import helpers from Node.js
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Recreate __dirname and __filename
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const file = __dirname;
const filePath = "Hello.txt";

fs.promises
    .readdir(__dirname)
    .then(data => console.log(data))
    .catch((err) => console.log(err))

fs.promises
    .writeFile(filePath, "My name is khan Yes", "utf-8")
    .then(console.log("File Created Successfully"))
    .catch((err) => console.log(err));

// fs.promises
//     .readFile(filePath, "utf-8")
//     .then(data => console.log(data))
//     .catch((err) => console.log(err));

fs.promises
    .appendFile(filePath, "\nThis is updated data hyy", "utf-8")
    .then(console.log("File updated"))
    .catch((err) => console.log(err));

fs.promises
    .readFile(filePath, "utf-8")
    .then(data => console.log(data))
    .catch((err) => console.log(err));

    // fs.promises
    // .unlink(filePath)
    // .then(console.log("File Deleted Successfully"))
    // .catch((err) => console.log(err));
