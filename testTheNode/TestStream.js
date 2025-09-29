const { Readable } = require('stream');

const inStream = new Readable({
    read() { }
})

inStream.push("Hello");
inStream.push("Hai");

//inStream.push(null);
inStream.pipe(process.stdout)