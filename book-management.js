const myLibrary = [];

const modal = document.getElementById('formModal');
const newBookBtn = document.getElementById('form-book-act');
const formBook = document.getElementById('book-form');
const refreshBtn = document.getElementById('refresh-books');
const bookTable = document.getElementById('book-display');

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

Book.prototype.readBook = function() {
    this.isRead = true;
}

function addBooktoLibrary(title, author, pages, genre) {
    const newBook = new Book(title, author, pages, genre, false);
    myLibrary.push(newBook);
    console.log(myLibrary);
}

function displayBooks() {
    bookTable.innerHTML = '';

    const header = document.createElement("tr");
    myLibrary.forEach(book => {
        const cell = document.createElement("th");
        cell.textContent = book.title;
        header.appendChild(cell);
    });
    bookTable.appendChild(header);

    const bookRow = document.createElement("tr");
    myLibrary.forEach(book => {
        const cellBook = document.createElement("th");
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = 'Delete';
        deleteBtn.id = book.id;
        deleteBtn.addEventListener('click', (event) => {
            const index = myLibrary.findIndex(book => book.id === event.target.id);
            if (index > -1) {
                myLibrary.splice(index, 1);
            }
        })
        const readBtn = document.createElement("button");
        readBtn.textContent = 'Read';
        readBtn.addEventListener('click', (event) => {
            const index2 = myLibrary.findIndex(book => book.id === book.id);
            myLibrary[index2].readBook();
        })
        cellBook.innerHTML = `Author: ${book.author}<br>Pages: ${book.pages}<br>Genre: ${book.genre}<br>Read: ${book.isRead}`
        cellBook.appendChild(deleteBtn);
        cellBook.appendChild(readBtn);
        bookRow.appendChild(cellBook);
    })
    bookTable.appendChild(bookRow);
}