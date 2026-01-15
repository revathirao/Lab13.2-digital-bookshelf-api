// Import the Book model to interact with MongoDB
const Book = require("../models/Book");

// CREATE a new book
export async function createBook(req, res) {
   try {
      // Create a new book using request body data
      const newProduct = await Book.create(req.body);
      // Return the created book
      res.status(201).json(newProduct);
   } catch (srr) {
   
      });
   }
}
