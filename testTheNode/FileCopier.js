const  { createReadStream, createWriteStream } = require("fs");
const path = require("path");

const inputFilePath = path.join('./', "ExportTest.js");
const outputPathFile = path.join('./views', "FilterWeek.txt");

const readableStream = createReadStream(inputFilePath, {
    encoding: "utf-8",
    highWaterMark: 16
});

const writableStream = createWriteStream(outputPathFile);
readableStream.pipe(writableStream);

readableStream.on("error", (err) => console.log("Error", err));
writableStream.on("error", (err) => console.log("Error", err));

