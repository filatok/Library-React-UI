# 📚 Librarium — Library Management UI

A React frontend for managing a library catalog of books and authors.

## Features

- View, create, edit, and delete **authors** and **books**
- Assign books to authors and authors to books
- Clean, responsive UI with a warm editorial theme

## Tech Stack

- React
- React Router DOM
- Axios

## Getting Started

### Prerequisites
- Node.js
- A running backend at `http://localhost:8080`

### Installation

```bash
git clone https://github.com/filatok/Library-React-UI.git
cd Library-React-UI
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

| Page | Description |
|------|-------------|
| `/` | Home page |
| `/authors` | List of all authors |
| `/authors/new` | Create a new author |
| `/authors/:id` | Edit author and manage their books |
| `/books` | List of all books |
| `/books/new` | Create a new book |
| `/books/:id` | Edit book and manage its authors |
