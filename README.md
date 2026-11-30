# Library Management API

A simple REST API for managing a library's books, built with Node.js, Express and MongoDB (Mongoose).

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express 4
- **Database**: MongoDB via Mongoose 8
- **Config**: dotenv

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- [MongoDB](https://www.mongodb.com/) (local or Atlas)

## Setup

```bash
git clone https://github.com/kartz404/library-management.git
cd library-management
npm install
cp .env.example .env
```

| Variable    | Description                    | Example                                          |
| ----------- | ------------------------------ | ------------------------------------------------ |
| `MONGO_URI` | MongoDB connection string      | `mongodb://localhost:27017/library_management`   |
| `PORT`      | Port the API listens on        | `3000`                                           |

> `.env` is git-ignored. Never commit real credentials.

## Running

```bash
node app.js
```

The server starts on `http://localhost:3000`.

## API Endpoints

| Method | Path         | Body                                              | Description         |
| ------ | ------------ | ------------------------------------------------- | ------------------- |
| GET    | `/`          | None                                              | Welcome message     |
| GET    | `/api/books` | None                                              | List all books      |
| POST   | `/api/books` | `{ "title", "author", "publishedDate"? }`         | Add a book          |

### Example

```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Dune","author":"Frank Herbert","publishedDate":"1965"}'

curl http://localhost:3000/api/books
```

`title` and `author` are required. A request without them returns `400`.

## Project Structure

```
library-management/
├── app.js            # Express server, Book model and /api/books routes
├── models/
│   ├── Book.js       # Extended book schema (ISBN, copies, genre, year)
│   └── User.js       # Library member schema (membership, borrowed books)
├── routes/
│   ├── books.js      # Full book CRUD routes
│   └── users.js      # Member CRUD routes
└── .env.example
```

## Roadmap

`models/` and `routes/` hold a fuller version of the API: book CRUD with ISBN and copy tracking, plus library members. `app.js` doesn't load these yet. To enable them, mount the routers in `app.js` (`app.use('/api/books', require('./routes/books'))` and `app.use('/api/users', require('./routes/users'))`) and remove the inline `Book` model.

## Changelog

- Added `.gitignore`, `.env.example` and this README.
