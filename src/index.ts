import express from "express";
import path from "path";
import bodyParser from "body-parser";

import {
  homePage,
  listBooks,
  searchBooks,
  addBook
} from "./controllers/bookController";

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.get("/", homePage);
app.get("/books", listBooks);
app.get("/books/search", searchBooks);
app.post("/books", addBook);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
