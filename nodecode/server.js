import express from "express";
import { connect } from "mongoose";
import { router } from './src/routes/bookRoutes';

const app = express();
const port = 3000;

connect("mongodb://localhost:27017/mydb", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.use(json());
app.use("/src/books", router);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
