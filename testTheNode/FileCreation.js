const readline = require("readline");
const fs = require("fs");

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const fileCreation = () => {
    r1.question('Enter your filename:', (filename) => {
        r1.question("Enter the content for your file:", (content) => {
            fs.writeFile(`${filename}.txt`, content, (err) => {
                err ? console.log(`Error writing file:, ${err.message}`) : console.log(`File "${filename}.txt" created successfully!`);
                r1.close();
            })
        })
    })
}

fileCreation();
