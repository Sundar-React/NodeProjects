import express  from "express";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/call",(req, res, next) => {
  req.user = "Sundar ";
  //appendFile("./log.txt",`${req.method}:${req.path}`,(err, data) => { next(); })
  //res.send({name:"Sundar"});
 
  next();
});

app.use((req, res, next) => {
  console.log("Hello2");
  res.send(req.user+"Hello");
});

app.listen(3001, () => {
  console.log("running on port 3001");
});
