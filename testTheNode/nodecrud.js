import bodyParser  from "body-parser";
import express  from "express";
import cors from "cors";
const app = express();
//const localStorage = require("node-localstorage");

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.enable('trust proxy');

app.get("/api/get", (req, res) => {
    res.send([{ empId:1, name:'Sundar', address:'Patna' },
    { empId:2, name:'Sundar', address:'Patna' }]);
})

app.post("/api/post", (req, res) => {
    var kkk = req.body;
    res.send(kkk);
})

app.put("/api/put", (req, res) => {
    let ppp = req.body;
    res.send(ppp);
})

app.delete("/api/delete/:empid/:name", (req, res) => {
    var myquery = parseInt(req.params.empid)
    res.send("DELETE api is running" + myquery + req.params.name);
})

app.listen(3000, () => {
    console.log("running on port 3000")
})