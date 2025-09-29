const bodyParser = require("body-parser");
const express = require("express");
const cors = require("cors");
const app = express();
const router = express.Router();

const mealModel = require("./models/mealModel");

app.use(cors());
app.use(express.json())
app.use(bodyParser.urlencoded({ extended:true }));

app.get("/meals", (req, res) => {
    const meals = mealModel.getMeals();
    console.log(meals)
    res.send(meals);
});

  app.listen(3001, ()=> {
    console.log("running on port 3001")
   });