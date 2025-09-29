import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Chauhan1234@#",
    database: "employeedb"
});

console.log("MySQL is connected");
console.log(db);

db.then((data) => console.log(data));
//const [rows] = db.execute(`select * from emp`);
//console.log(rows);
    
