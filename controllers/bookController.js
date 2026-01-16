// Import the Book model to interact with MongoDB
const Book = require("../models/Book");

// CREATE a new book
export async function createBook(req, res) {
   try {
      // Create a new book using request body data
      const newProductBook = await Book.create(req.body);
      // Return the created book
      res.status(201).json(newBook);
   } catch (srr) {
      console.error("Error creating Book:", error);
      res.status(400).json({
         error: "Failed to create Book",
         details: error.message,
      });
   }
}

//READ all books
export async function getAllBooks(req, res) {
   try {
      // Fetch all books from the database
      const allBooks = await Book.find();
      // Send books as JSON
      res.status(201).json(allBooks);
   } catch (srr) {
      console.error("Error Fetching All Books :", error);
      res.status(400).json({
         error: "Failed to fetch Books",
         details: error.message,
      });
   }
}

// READ one book by ID
export async function getBookById(req, res) {
   try {
      // Fetch all books from the database
      const oneBook = await Book.findById(req.params.id);

      // If book not found, return 404
      if (!oneBook) {
         return res.status(404).json({ message: "Book not found" });
      }
      // Return the  book
      res.status(201).json(allBooks);
   } catch (srr) {
      console.error("Error Fetching a book", error);
      res.status(400).json({
         error: "Failed to Fetch a Book",
         details: error.message,
      });
   }
}

// UPDATE a book by ID
export async function updateBook(req, res) {
   try {
      // Update the book and return the updated document
      const editedProd = await Book.findByIdAndUpdate(req.params.id, req.body, {
         new: true,
      });
      // If book not found, return 404
      if (!updatedBook) {
         return res.status(404).json({ message: "Book not found" });
      }
      // Send updated book
      res.status(200).json(updatedBook);
   } catch (srr) {
      console.error("Error updating product:", error);
      res.status(400).json({
         error: "Failed to update pproduct",
         details: error.message,
      });
   }
}

// DELETE a book by ID
export async function deleteBook(req, res) {
   try {
      // Delete the book from the database
      const deletedBook = await Book.findByIdAndDelete(req.params.id);
      // If book not found, return 404
      if (!deletedBook) {
         return res.status(404).json({ message: "Book not found" });
      }
      // Confirm deletion
      res.status(200).json({ message: "Book deleted successfully" });
   } catch (srr) {
      console.error("Error deleting product:", error);
      res.status(400).json({
         error: "Failed to delete pproduct",
         details: error.message,
      });
   }
}
