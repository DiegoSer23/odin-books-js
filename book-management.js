const myLibrary = [];

const modal = document.getElementById('formModal');
const newBookBtn = document.getElementById('form-book-act');
const formBook = document.getElementById('book-form');
const refreshBtn = document.getElementById('refresh-books');

formBook.addEventListener('submit', function(event) {
    event.preventDefault();
    const data = new FormData(event.target);
    const title = data.get('book-title');
    const author = data.get('book-author');
    const pages = data.get('book-pages');
    const genre = data.get('book-genre');
    addBooktoLibrary(title, author, pages, genre);
    modal.close();
})

newBookBtn.addEventListener('click', () => {
    modal.showModal();
})

refreshBtn.addEventListener('click', () => {
    displayBooks();
})

function Book(title, author, pages, genre, isRead) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.genre = genre;
    this.isRead = isRead;
}

function addBooktoLibrary(title, author, pages, genre) {
    const newBook = new Book(title, author, pages, genre, false);
    myLibrary.push(newBook);
    console.log(myLibrary);
}

function displayBooks() {
    const table = document.createElement("table");

    const header = document.createElement("tr");
    myLibrary.forEach(book => {
        const cell = document.createElement("th");
        cell.textContent = book.title;
        header.appendChild(cell);
    });
    table.appendChild(header);

    const bookRow = document.createElement("tr");
    myLibrary.forEach(book => {
        const cellBook = document.createElement("th");
        cellBook.textContent = `Author: ${book.author}
        Pages: ${book.pages}
        Genre: ${book.genre}
        Read: ${book.isRead}`
        bookRow.appendChild(cellBook);
    })
    table.appendChild(bookRow);
    document.body.appendChild(table);
}