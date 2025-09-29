import Book, { find } from "../models/books";

export async function createBook(req, res) {
  try {
    const book = new Book(req.body);
    const savedBook = await book.save();
    res.status(201).json(savedBook);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllBooks(req, res) {
  try {
    const books = await find();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
