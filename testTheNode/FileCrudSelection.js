import readline from "readline";
import fs from 'fs/promises';

const file = './';
const filePath = "./views/my.txt";

// import helpers from Node.js
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Recreate __dirname and __filename
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const showMenu = () => {
    console.log("\n1: Read File");
    console.log("2: Write File");
    console.log("3: Update File");
    console.log("4: Delete File");
    console.log("5: Search in File");
    console.log("6: List Directory");
    console.log("7: Exit");
    r1.question("Choose an option:", handleInput)
}

const handleInput = (option) => {
    switch (option) {
        case "1":
            fs
                .readFile(filePath, "utf-8")
                .then(data => console.log(data))
                .catch((err) => console.log(err))
            showMenu()
            break;

        case "2":
            console.log("Enter the content  in file")
            fs
                .writeFile(filePath, "my name is khan", "utf-8")
                .then(console.log("File Created Successfully"))
                .catch((err) => console.log(err));
            showMenu()
            break;

        case "3":
            fs
                .appendFile(filePath, "\nThis is updated data hyy", "utf-8")
                .then(console.log("File updated"))
                .catch((err) => console.log(err));
            showMenu()
            break;

        case "4":
            fs.
                readFile('my.txt', 'utf8', (err, data) => {
                    if (err) {
                        console.error('Error reading file:', err);
                        return;
                    }
                    const searchTerm = 'Sir';
                    if (data.includes(searchTerm)) {
                        console.log(`Found "${searchTerm}" in the document.`);
                    }
                    const lines = data.split('\n');
                    console.log('First line:', lines);
                });
            showMenu()
            break;

        case "5":
            fs
                .unlink(filePath)
                .then(console.log("File Deleted Successfully"))
                .catch((err) => console.log(err));
            showMenu()
            break;

        case "6":
            fs
                .readdir(__dirname)
                .then(data => console.log(data))
                .catch((err) => console.log(err))
            showMenu()
            break;

        case "7":
            console.log("Bye Bye");
            r1.close();
            break;

        default:
            console.log("Invalid Option, Please try again");
            showMenu();
    }
}

showMenu();
