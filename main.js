const myLibrary = [];

function Book(title, author, pages) {
  // the constructor...
    if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.id = crypto.randomUUID();
  addBookToLibrary(this);
}


function addBookToLibrary(book) {
   myLibrary.push(book);
  // take params, create a book then store it in the array
}

// function displayBooks() {
//     let libraryContainer = document.querySelector('body');
//     let bookContainer = document.createElement("div");
//     libraryContainer.appendChild(bookContainer);
//     let bookDetail = document.createElement("div");
//     bookContainer.appendChild(bookDetail);
//     myLibrary.map(book => bookDetail.textContent += `Title: ${book.title} Author: ${book.author} Pages: ${book.pages} ID: ${book.id}`);

// }

function displayBooks() {
    let bookContainer = document.querySelector('.book-container');
    bookContainer.innerHTML = myLibrary.map(book => `<div class= "book-details" data-index-number=${book.id}> <div >${book.title}</div> <div>${book.author}</div> <div>${book.pages}</div> <div><button>Remove</button></div></div>`).join('');

}

const addNewBookButton = document.querySelector('#submit-book');

addNewBookButton.addEventListener('click', (event) => {
    event.preventDefault();
    const newTitle = document.getElementById('title').value;
    const newAuthor = document.getElementById('author').value;
    const bookPages = document.getElementById('pages').value;
    new Book( newTitle, newAuthor, bookPages);
    document.querySelector('dialog').close();
    displayBooks();
    console.log('book-added');

})

document.addEventListener('click', (event) => {
    if (event.target.tagName === 'BUTTON' && event.target.textContent === 'Remove') {
        myLibrary.splice(myLibrary.findIndex(book => book.id === event.target.parentNode.parentNode.dataset.indexNumber), 1);
        displayBooks();
    }
})