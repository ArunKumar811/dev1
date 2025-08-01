const STORAGE_KEY = 'books';
function getBooks() { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
function saveBooks(books) { localStorage.setItem(STORAGE_KEY, JSON.stringify(books)); }
function addBook() {
  const books = getBooks();
  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  if (title && author) {
    books.push({ title, author });
    saveBooks(books);
    loadBooks();
  }
}
function loadBooks() {
  const books = getBooks();
  const list = document.getElementById('bookList');
  list.innerHTML = books.map(book => `<li>${book.title} by ${book.author}</li>`).join('');
}
window.onload = loadBooks;
