require("dotenv").config(); // Load environment variables from a .env file into process.env
const express = require("express"); // Import the Express library
const app = express(); // Create an instance of an Express application
const connectDB = require("./db/connection"); //import the DB connection

// Set the port for the server to listen on
// If process.env.PORT is defined , use it; otherwise default to 3001
const PORT = process.env.PORT || 3001;

// Import the movie routes defined in routes/movieRoutes.js
const bookRoutes = require("./routes/bookRoutes");

// Middleware to parse incoming JSON request bodies
// This allows us to access req.body for POST/PUT requests
app.use(express.json());
app.use(express.urlencoded());

// Connect to database
connectDB();

// Middleware to parse URL-encoded request bodies (like form submissions)
app.use(express.urlencoded());

// Mount the movie routes under the "/api" path
// Example: /api/search or /api/movies/:id
app.use("/api/books", bookRoutes);

// Start the server and listen on the specified PORT
// Logs a message to the console once the server is running
app.listen(PORT, () => {
   console.log(`Server is running on http://localhost:${PORT}`);
});
