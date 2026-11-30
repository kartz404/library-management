# Library Management API

A simple REST API for managing books, built with Node.js, Express and MongoDB (Mongoose).

## Setup

```bash
npm install
cp .env.example .env   # then edit MONGO_URI if needed
node app.js
```

The server runs on `http://localhost:3000` by default.

## Endpoints

| Method | Path         | Description                      |
| ------ | ------------ | -------------------------------- |
| GET    | `/`          | Welcome message                  |
| GET    | `/api/books` | List all books                   |
| POST   | `/api/books` | Add a book (`title`, `author`, optional `publishedDate`) |
