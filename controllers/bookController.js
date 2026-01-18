// Import the Book model to interact with MongoDB
const mongoose = require("mongoose");
const Book = require("../models/Book");

// CREATE a new book
async function createBook(req, res) {
   try {
      // Create a new book using request body data
      const newBook = await Book.create(req.body);
      console.log(req.body); //for debugging pupose

      // Return the created book
      res.status(201).json(newBook);
   } catch (error) {
      console.error("Error creating Book:", error);
      res.status(400).json({
         error: "Failed to create Book",
         details: error.message,
      });
   }
}

//Get all books
async function getAllBooks(req, res) {
   try {
      // Fetch all books from the database
      const allBooks = await Book.find();
      // Send books as JSON
      res.status(200).json(allBooks);
   } catch (error) {
      console.error("Error Fetching All Books :", error);
      res.status(400).json({
         error: "Failed to fetch Books",
         details: error.message,
      });
   }
}

// Get one book by ID
async function getBookById(req, res) {
   const { id } = req.params;

   if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid book ID" });
   }

   try {
      // Fetch a book from the database
      const oneBook = await Book.findById(id);

      // const oneBook = await Book.findOne({ _id: id });  for debugging

      // If book not found, return 404
      if (!oneBook) {
         return res.status(404).json({ message: "Book not found" });
      }
      // Return the  book
      res.status(200).json(oneBook);
   } catch (error) {
      console.error("Error Fetching a book", error);
      res.status(400).json({
         error: "Failed to Fetch a Book",
         details: error.message,
      });
   }
}

// UPDATE a book by ID
async function updateBook(req, res) {
   try {
      // Update the book and return the updated document
      const updatedBook = await Book.findByIdAndUpdate(
         req.params.id,
         req.body,
         {
            new: true,
         }
      );
      // If book not found, return 404
      if (!updatedBook) {
         return res.status(404).json({ message: "Book not found" });
      }
      // Send updated book
      res.status(200).json(updatedBook);
   } catch (error) {
      console.error("Error updating Book:", error);
      res.status(400).json({
         error: "Failed to update Book",
         details: error.message,
      });
   }
}

// DELETE a book by ID
async function deleteBook(req, res) {
   try {
      // Delete the book from the database
      const deletedBook = await Book.findByIdAndDelete(req.params.id);
      // If book not found, return 404
      if (!deletedBook) {
         return res.status(404).json({ message: "Book not found" });
      }
      // Confirm deletion
      res.status(200).json({ message: "Book deleted successfully" });
   } catch (error) {
      console.error("Error deleting Book:", error);
      res.status(400).json({
         error: "Failed to delete Book",
         details: error.message,
      });
   }
}

// EXPORT FUNCTIONS
module.exports = {
   createBook,
   getAllBooks,
   getBookById,
   updateBook,
   deleteBook,
};
