
let myLibrary = [];

function Book(title, author, pages, isRead) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
}
Book.prototype.toggleRead = function () {
    this.isRead = !this.isRead;
};

function addBookToLibrary(title, author, pages, isRead) {
    const book = new Book(title, author, pages, isRead);
    myLibrary.push(book);
}

const booksContainer = document.querySelector('.books-container');

function displayBooks() {
    booksContainer.textContent = "";
    if (myLibrary.length === 0) {
        const emptyMsg = document.createElement("p");
        emptyMsg.classList.add("empty-message");
        emptyMsg.textContent = "You haven't added any books yet.";
        booksContainer.append(emptyMsg);
        return;
    }

    myLibrary.forEach(function (book) {

        const bookCard = document.createElement('div');
        bookCard.classList.add('book-card');
        bookCard.dataset.id = book.id;
        booksContainer.append(bookCard);

        const bookDetail = document.createElement('div');
        bookDetail.classList.add('book-detail');
        bookCard.append(bookDetail);

        const bookTitle = document.createElement('span');
        bookTitle.classList.add('title');
        bookTitle.textContent = `Title: ${book.title}`;
        bookDetail.append(bookTitle);

        const bookAuthor = document.createElement('span');
        bookAuthor.classList.add('author');
        bookAuthor.textContent = `Author: ${book.author}`;
        bookDetail.append(bookAuthor);

        const bookPages = document.createElement('span');
        bookPages.classList.add('pages');
        bookPages.textContent = `Pages: ${book.pages}`;
        bookDetail.append(bookPages);

        const readStatus = document.createElement('span');
        readStatus.classList.add('read');
        readStatus.textContent = book.isRead ? "Read Status: Read" : "Read Status: Not Read";
        bookDetail.append(readStatus);

        const cardBtns = document.createElement('div');
        cardBtns.classList.add('card-buttons');
        bookCard.append(cardBtns);

        const toggleBtn = document.createElement('button');
        toggleBtn.classList.add('toggle-button');
        toggleBtn.textContent = 'Toggle Read Status';
        cardBtns.append(toggleBtn);

        toggleBtn.addEventListener('click', () => {
            book.toggleRead();
            displayBooks();
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('delete-button');
        deleteBtn.textContent = 'Delete Book';
        cardBtns.append(deleteBtn);

        deleteBtn.addEventListener('click', () => {

            myLibrary = myLibrary.filter((item) => item.id !== book.id);
            displayBooks();
        });
    });
}

const dialog = document.querySelector('dialog');
const openBtn = document.getElementById("open-modal-btn");

openBtn.addEventListener('click', () => {
    dialog.showModal();
});

const newBookForm = document.querySelector('form');

newBookForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = document.querySelector('#title').value;
    const author = document.querySelector('#author').value;
    const pages = Number(document.querySelector('#pages').value);
    const isRead = document.querySelector('#read').checked;

    addBookToLibrary(title, author, pages, isRead);
    displayBooks();
    newBookForm.reset();
    dialog.close();
});
displayBooks();