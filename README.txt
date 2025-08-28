📚 Book Finder Application

A simple React web application that allows users to search for books using the Open Library API.
Built with React + plain CSS

🚀 Features

Search books by title.

Displays book title, author(s), and publication year.

Shows book covers (if available).

Error handling (e.g., “No books found” after clicking search).

Responsive design (works on both mobile & desktop).

🛠️ Tech Stack

React – Frontend framework

CSS – Styling

Open Library API – Data source (https://openlibrary.org/search.json?title={bookTitle})
book-finder/
├── src/
│   ├── App.js        # Main app component
│   ├── index.js      # React entry point
│   ├── index.css     # Styling (plain CSS)
│      
├── package.json
└── README.md

⚙️ Installation & Setup

Clone the repo or download the source code.

git clone https://github.com/yourusername/book-finder.git
cd book-finder


Install dependencies:

npm install


Start the development server:

npm start


Open your browser at:

http://localhost:3000

🌍 Deployment

The app can be deployed on any free hosting service like:

CodeSandbox

StackBlitz

Netlify

Vercel

live link here:
[https://codesandbox.io/p/sandbox/tz9d7g]

📌 Notes

Uses plain CSS for layout & responsiveness.

Shows “No books found” only after search button is clicked.

Error handling for API/network failures.
