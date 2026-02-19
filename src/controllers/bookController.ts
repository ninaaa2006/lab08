import { Request, Response } from "express";
import { getBooks, saveBooks } from "../services/fileDb";

// Home Page
export const homePage = (req: Request, res: Response) => {
  res.render("home");
};

// List Books
export const listBooks = (req: Request, res: Response) => {
  const books = getBooks();
  res.render("books", { books });
};

// Search Books
export const searchBooks = (req: Request, res: Response) => {
  const name = req.query.name as string;
  const books = getBooks();

  const filtered = books.filter(book =>
    book.name.toLowerCase().includes(name.toLowerCase())
  );

  res.render("books", { books: filtered });
};

// Add Book
export const addBook = (req: Request, res: Response) => {
  const books = getBooks();

  const newBook = {
    id: books.length + 1,
    name: req.body.name,
    author: req.body.author,
    price: Number(req.body.price)
  };

  books.push(newBook);
  saveBooks(books);

  res.redirect("/books");
};
