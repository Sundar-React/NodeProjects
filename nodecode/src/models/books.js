import { mongoose } from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: false },
  author: { type: String, required: false },
  publishedDate: { type: Date, required: false },
});
const Book = mongoose.model(bookSchema);

export { Book };
