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

### Books: `/api/books`

| Method | Path              | Body                                                                                  | Description        |
| ------ | ----------------- | ------------------------------------------------------------------------------------- | ------------------ |
| GET    | `/api/books`      | None                                                                                  | List all books     |
| GET    | `/api/books/:id`  | None                                                                                  | Get one book       |
| POST   | `/api/books`      | `{ "title", "author", "ISBN"?, "genre"?, "publicationYear"?, "totalCopies"?, "availableCopies"? }` | Add a book |
| PUT    | `/api/books/:id`  | Any book fields                                                                       | Update a book      |
| DELETE | `/api/books/:id`  | None                                                                                  | Delete a book      |

### Members: `/api/users`

| Method | Path              | Body                                                     | Description                                  |
| ------ | ----------------- | -------------------------------------------------------- | -------------------------------------------- |
| GET    | `/api/users`      | None                                                     | List members (with borrowed books populated) |
| GET    | `/api/users/:id`  | None                                                     | Get one member (with borrowed books)         |
| POST   | `/api/users`      | `{ "name", "email", "membershipType"? }`                 | Register a member                            |
| PUT    | `/api/users/:id`  | Any member fields, e.g. `{ "borrowedBooks": [bookId] }`  | Update a member                              |
| DELETE | `/api/users/:id`  | None                                                     | Delete a member                              |

`GET /` returns a welcome message.

### Responses

| Status | When |
| ------ | ---- |
| `201` | Created |
| `400` | Missing required field (`title`/`author`, `name`/`email`) or invalid ID |
| `404` | Book or member not found |
| `409` | Duplicate ISBN or email |
| `500` | Unexpected server error |

### Example

```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Dune","author":"Frank Herbert","ISBN":"978-0441013593","totalCopies":3}'

curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Asha","email":"asha@example.com"}'
```

## Project Structure

```
library-management/
├── app.js               # Express server, MongoDB connection, mounts routes
├── models/
│   ├── Book.js          # title, author, ISBN (unique), copies, genre, year
│   └── User.js          # name, email (unique), membershipType, borrowedBooks
├── routes/
│   ├── books.js         # Book CRUD
│   ├── users.js         # Member CRUD
│   └── handleError.js   # Maps DB errors to 400 / 409 / 500
└── .env.example
```

## Changelog

- **Routes connected**: `app.js` now mounts the full book and member routers from `routes/`. Previously it defined its own two-endpoint book API and never loaded them.
- **Fix**: `ISBN` is unique but optional. Before, adding a second book without an ISBN failed with a duplicate-key error. The index is now sparse.
- **Error handling**: validation errors and bad IDs return `400`, duplicates return `409`, and updating or deleting a missing record returns `404`. Previously these all returned `500` or a false success.
- Added `.gitignore`, `.env.example` and this README.
