const myLibrary = [];                                                   // array to store books
const bookTitle = document.querySelector(".book-title");                // book title in book cards
const bookAuthor = document.querySelector(".book-author");              // book author in book cards
const bookPages = document.querySelector(".book-pages");                // book pages in book cards
const bookCard = document.querySelector(".book-card");                  // book card element
const bookDisplay = document.querySelector(".book-display");            
const newBookDialog = document.querySelector("#new-book-dialog");       // dialog modal 
const newBookButton = document.querySelector(".add-book");              // add new book button
const closeModal = document.querySelector("#close-modal-btn");              // cancel button in modal 
const form = document.querySelector("#new-book-dialog");                //form element in our modal 
const deleteBook = document.querySelector(".delete-book-button");       // delete book button 
const changeRead = document.querySelector(".change-read-button");       // change read status button


function Book(title, author, pages, read, id) {
	this.title = title;
	this.author = author;
	this.pages = pages;
	this.read = read;
    this.id = id;
}


Book.prototype.changeRead = function () {
    if(this.read === 'Read') this.read = 'Not read';
    else this.read = 'Read';
}

function addBookToLibrary (title, author, pages, read){
    const book = new Book(title, author, pages, read, crypto.randomUUID());
    myLibrary.push(book);
}



function showBooks () {
    bookDisplay.textContent = "";                                           // reset the display container to avoid duplication                                                        
    for(const book of myLibrary){
        const clonedCard = bookCard.cloneNode(true);                        // clone a book card to put new info on it
        const newTitle = clonedCard.querySelector("#book-title");
        const newAuthor = clonedCard.querySelector("#book-author");
        const newPages = clonedCard.querySelector("#book-pages");
        const newRead = clonedCard.querySelector("#book-read");
        const newChangeRead = clonedCard.querySelector(".change-read-button");

        clonedCard.dataset.id = book.id;                                    // add id data attribute to cloned book card to indentify it on deletion    
        newTitle.textContent = book.title;
        newAuthor.textContent = book.author;
        newPages.textContent = book.pages;
        newRead.textContent = book.read;
        if(book.read === 'Read') newChangeRead.textContent = 'Mark as Unread';
        else newChangeRead.textContent = ' Mark as Read';

        bookDisplay.append(clonedCard);
    }
}

showBooks();


closeModal.addEventListener('click', (event) =>{
    event.preventDefault();
     newBookDialog.close();
    });


form.addEventListener('submit' , (event) => {                                       // new book form submit event
    event.preventDefault();

    const title = document.querySelector('input[name="title"]').value;
    const author = document.querySelector('input[name="author"]').value;
    const pages = document.querySelector('input[name="pages"]').value;
    const readCheckbox = document.querySelector('input[name="read"]');              // the checkbox element for read or not
    let read = '';                          
    if(readCheckbox.checked === true) read = 'Read';
    else read = "Not read"
    
    addBookToLibrary(title, author, pages, read);
    showBooks();
})

bookDisplay.addEventListener('click', (event) => {                              // delete book event using event delegation

    if(event.target.closest('.delete-book-button')){
        const currentBook = event.target.closest('.book-card');
        const id = currentBook.dataset.id;
        const index = myLibrary.findIndex(book => book.id === id);
        myLibrary.splice(index, 1);
        currentBook.remove();
    }   
})

bookDisplay.addEventListener('click', (event) => {                              // change book read status event using event delegation

    if(event.target.closest('.change-read-button')){
        const currentBook = event.target.closest('.book-card');
        const id = currentBook.dataset.id;
        const index = myLibrary.findIndex(book => book.id === id);
        myLibrary[index].changeRead();
        console.log(myLibrary);
        showBooks();
    }   
})