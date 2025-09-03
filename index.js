const my_library = require('express');
const app = my_library();
app.use(my_library.json());

// In-memory book storage
let books = [
    { id: 1, title: "The Black Dragon", author: "Katie Hanna", year: 2025, completed: true, createdAt: new Date() },
    { id: 2, title: "One of Us is Lying", author: "Karen M. McManus", year: 2017, completed: true, createdAt: new Date() },
    { id: 3, title: "Tutankhamun's Trumpet", author: "Toby Wilkinson", year: 2022, completed: false, createdAt: new Date() }
];
 // GET /books => Gets all books
 app.get('/books', (req, res) => {
    res.json({ success: true, data: books});
 });

 
 // GET /books/:id => Gets book by ID
 app.get('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    if (!book) return res.status(404).json({success: false, message: "Book not found"});
    res.json({ success: true, data: book});
 });


 // POST /books → Add a new book (with validation & createdAt)
app.post('/books', (req, res) => {
  const { title, author, year, completed } = req.body;

  if (!title || !author || !year) {
    return res.status(400).json({ success: false, message: "Title, author and year are required" });
  }
  if (year <= 1900) {
    return res.status(400).json({ success: false, message: "Year must be greater than 1900" });
  }

  const newBook = { 
    id: books.length + 1, 
    title, 
    author, 
    year, 
    completed: completed || false,
    createdAt: new Date()
  };

  books.push(newBook);
  res.status(201).json({ success: true, data: newBook });
});


// GET /books/completed → Return only completed books
app.get('/books/completed', (req, res) => {
  const completedBooks = books.filter(b => b.completed === true);
  res.json({ success: true, data: completedBooks });
});

// GET /books/search?title=tutankhamun → Search by title
app.get('/books/search', (req, res) => {
  const { title } = req.query;
  if (!title) return res.status(400).json({ success: false, message: "Title query required" });

  const results = books.filter(b => b.title.toLowerCase().includes(title.toLowerCase()));
  res.json({ success: true, data: results });
});


// PUT /books/:id → Update book by ID
app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, author, year, completed } = req.body;

  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ success: false, message: "Book not found" });

  if (year && year <= 1900) {
    return res.status(400).json({ success: false, message: "Year must be greater than 1900" });
  }


  // Update fields only if provided
  if (title) book.title = title;
  if (author) book.author = author;
  if (year) book.year = year;
  if (typeof completed === 'boolean') book.completed = completed;

  res.json({ success: true, data: book });
});


// DELETE /books/:id → Delete book by ID
app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = books.findIndex(b => b.id === id);

  if (index === -1) return res.status(404).json({ success: false, message: "Book not found" });

  books.splice(index, 1);
  res.json({ success: true, message: "Book deleted successfully" });
});


 //Start server
 const PORT = 5000;
 app.listen(PORT, () => console.log(`Book Tracker API is running on http://localhost:${PORT}`));