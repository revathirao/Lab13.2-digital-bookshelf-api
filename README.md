# Digital Bookshelf API

## Description

A RESTful API built with Express and MongoDB to manage a library's book inventory.

## Technologies Used

-  Node.js
-  Express
-  MongoDB Atlas
-  Mongoose
-  dotenv

## API Endpoints

-  POST /api/books
-  GET /api/books
-  GET /api/books/:id
-  PUT /api/books/:id
-  DELETE /api/books/:id

## How to Run

1. npm install
2. Create a .env file
3. node server.js

## Reflection

1. Why is it beneficial to separate your routes, models, and database connection into different directories?

Benefits:

# Organization & Maintainability

Each part of the app has a clear responsibility:

models/ → defines the data structure
routes/ → defines API endpoints
db/ → handles database connection logic
Makes it easier to locate and update code.

# Reusability

Models can be reused across multiple routes or controllers.
Database connection can be reused in multiple controllers without rewriting code.

# Scalability

As your app grows, having a modular structure avoids messy spaghetti code.
New routes or models can be added without touching unrelated files.
Separation of Concerns
Each module has one responsibility, making debugging and testing easier.

2. What is the difference between PUT and PATCH HTTP methods, and which one does your PUT /:id endpoint more closely resemble?

| Method    | Purpose                    | Payload        | Behavior                                  |
| --------- | -------------------------- | -------------- | ----------------------------------------- |
| **PUT**   | Replace an entire resource | Full object    | Overwrites the existing resource entirely |
| **PATCH** | Update part of a resource  | Partial object | Only updates the fields you provide       |

PUT /:id endpoint:

In the current implementation,allow updating specific fields like this:
const updatedBook = await Book.findByIdAndUpdate(id, req.body, { new: true });
This only updates the fields provided in req.body, leaving other fields untouched.
Behavior is closer to PATCH, even though you are using PUT.

PUT = full replacement
PATCH = partial update
Endpoint used in lab behaves like PATCH, even if named PUT.

3. In the DELETE route, what is a good practice for the response you send back to the client after a successful deletion? Should you send the deleted object, a simple success message, or something else? Why?

Good practice for the DELETE route response

If the client doesn’t need the deleted object, return 204 No Content or a simple success message.
If the client might want details about what was deleted, return the deleted object.

Example responses:

// Simple success message
res.status(200).json({ message: "Book deleted successfully" });

// Or no content
res.status(204).send();
