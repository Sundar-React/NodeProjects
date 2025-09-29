import express from "express";
import { createBook, getAllBooks } from "../controllers/bookController";

var router = express.Router();


router.post("/", createBook);
router.get("/", getAllBooks);

// Implement other routes (GET /books/:id, PUT /books/:id, DELETE /books/:id) here...

export { router };
