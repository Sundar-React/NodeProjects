const MongoClient = require("mongodb").MongoClient;
const url = "mongodb://localhost:27017/";

const bodyParser = require("body-parser");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/api/get", (req, res) => {
  MongoClient.connect(url, (err, db) => {
    if (err) throw err;
    var dbo = db.db("mydb");
    dbo
      .collection("Employee")
      .find({})
      .sort({ id: 1 })
      .toArray((err, result) => {
        if (err) throw err;
        console.log("====>>>>>", result);
        res.send(result);
        db.close();
      });
  });
});

app.post("/api/getonerow", (req, res) => {
  MongoClient.connect(url, (err, db) => {
    if (err) throw err;
    var dbo = db.db("mydb");
    var myobj = req.body;
    console.log("My obj--------------------------------------------", myobj);
    dbo
      .collection("Employee")
      .find(myobj)
      .toArray((err, result) => {
        if (err) throw err;
        res.send(result);
        console.log(result);
        db.close();
      });
  });
});

app.post("/api/insert", (req, res) => {
  MongoClient.connect(url, (err, db) => {
    if (err) throw err;
    var dbo = db.db("mydb");
    var myobj = req.body;
    console.log("My obj--------------------------------------------", myobj);
    dbo.collection("Employee").insertOne(myobj, (err, result) => {
      if (err) throw err;
      res.send(result);
      console.log("Data Inserted", result);
      db.close();
    });
  });
});

app.delete(`/api/delete/:id`, (req, res) => {
  MongoClient.connect(url, (err, db) => {
    if (err) throw err;
    var dbo = db.db("mydb");
    var myquery = { id: req.params.id };
    console.log(
      "My query=-------------------------------------------------->",
      myquery
    );
    dbo.collection("Employee").deleteOne(myquery, (err, obj) => {
      if (err) res.send(err);
      console.log(obj);
      res.send("Deleted Successfully");
      db.close();
    });
  });
});

app.put("/api/update/:EmpID", (req, res) => {
  MongoClient.connect(url, (err, db) => {
    if (err) throw err;
    var dbo = db.db("mydb");
    console.log(
      "req---------------------------------------------------",
      req.body
    );
    const { firstname, lastname, email, password } = req.body;
    var myquery = { id: req.params.EmpID };
    var newvalues = {
      $set: {
        first_name: firstname,
        last_name: lastname,
        email: email,
        password: password,
      },
    };
    dbo
      .collection("Employee")
      .updateOne(myquery, newvalues, function (err, obj) {
        if (err) throw err;
        console.log(obj);
        res.send("1 document updated");
        db.close();
      });
  });
});

app.listen(3001, () => {
  console.log("running on port 3001");
});
