import fs from "fs";
import { Book } from "../models/Book";

const FILE_PATH = "books.json";

export function getBooks(): Book[] {
  const data = fs.readFileSync(FILE_PATH, "utf-8");
  return JSON.parse(data);
}

export function saveBooks(books: Book[]) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(books, null, 2));
}
