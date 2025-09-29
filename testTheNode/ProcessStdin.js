import fs from 'fs/promises';
const filePath = "./views/my.txt";

process.stdin.on('data', data => {
fs
.appendFile(filePath, `${data.toString().trim()}\n`, "utf-8")
.then(process.stdout.write("File updated\n"))
.catch((err) => console.log(err));
    if(data.toString().trim().toLocaleLowerCase()==='exit')
    process.exit(0);
});

process.stdout.write('please enter exit to quit\n');
