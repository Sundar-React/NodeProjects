import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";

import {
  handleGetAllUsers,
  handleInsertNewUser,
  handleGetById,
  handleUpdateById,
  handleDeleteById,
  handleTokenResponse,
} from "./controller.js";
import connectMongoDb from "./connection.js";
import { jwtAuthMiddleware } from "./jwt.js";

try {
 connectMongoDb("mongodb://localhost:27017/mydb").then(() =>
  console.log("Mongodb Connected")
);

} catch (error) {
  process.exit();
}

const app = express();
dotenv.config();

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

const router = express.Router();

router.route("/get").get(handleGetAllUsers)
router.route("/insert").post(handleInsertNewUser);
router.route("/find").post(handleGetById);
router.route("/update").put(handleUpdateById);
router.route("/delete").delete(handleDeleteById);

app.post("/tokenRes", jwtAuthMiddleware, handleTokenResponse); 

app.use("/api",router);
app.listen(3001, () => {
  console.log("running on port 3001");
});
