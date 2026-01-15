// Import Express to create a router
const express = require("express");
const router = express.Router();

// Import controller functions
const bookController = require("../controllers/bookController");

// Route to create a new book
router.post("/", bookController.createBook);

// Route to get all books
router.get("/", bookController.getAllBooks);

// Route to get a single book by ID
router.get("/:id", bookController.getBookById);

// Route to update a book by ID
router.put("/:id", bookController.updateBook);

// Route to delete a book by ID
router.delete("/:id", bookController.deleteBook);

// Export router
module.exports = router;
    