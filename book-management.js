const myLibrary = [];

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
}

function displayBooks() {
    const table = document.createElement("table");

    const header = document.createElement("tr");
    myLibrary.forEach(book => {
        const cell = document.createElement("th");
        cell.textContent = book.title;
        header.appendChild(cell);
    });

    const bookRow = document.createElement("tr");
    myLibrary.forEach(book => {
        const cellBook = document.createElement("th");
        cellBook.textContent = 
    })
}