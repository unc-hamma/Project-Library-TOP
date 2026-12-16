const myLibrary = [];                                                   // array to store books
const bookTitle = document.querySelector(".book-title");                // book title in book cards
const bookAuthor = document.querySelector(".book-author");              // book author in book cards
const bookPages = document.querySelector(".book-pages");                // book pages in book cards
const bookCard = document.querySelector(".book-card");                  // book card element
const bookDisplay = document.querySelector(".book-display");            
const newBookDialog = document.querySelector("#new-book-dialog");       // dialog modal 
const newBookButton = document.querySelector(".add-book");              // add new book button
const closeModal = document.querySelector("#close-modal");              // cancel button in modal 
const form = document.querySelector("#new-book-dialog");                //form element in our modal 
const deleteBook = document.querySelector(".delete-book-button");       // delete book button 


function Book(title, author, pages, read, id) {
	this.title = title;
	this.author = author;
	this.pages = pages;
	this.read = read;
    this.id = id;
}

Book.prototype.info = function () {
        if(!this.read)
            return this.title + " by " + this.author + ", " + this.pages + " pages." + " Not read yet." ;
        else 
            return this.title + " by " + this.author + ", " + this.pages + " pages." + " Read." ;	
    };

function addBookToLibrary (title, author, pages, read){
    const book = new Book(title, author, pages, read, crypto.randomUUID());
    myLibrary.push(book);
}



function showBooks () {
    for(const book of myLibrary){
        console.table(book.info());
        const clonedCard = bookCard.cloneNode(true);
        const bookTitle = clonedCard.querySelector(".book-title");
        const bookAuthor = clonedCard.querySelector(".book-author");
        const bookPages = clonedCard.querySelector(".book-pages");
        bookTitle.textContent = book.title;
        bookAuthor.textContent = book.author;
        bookPages.textContent = book.pages;
        bookDisplay.appendChild(clonedCard);
    }
}

showBooks();

function addBookToDisplay(book) {                                       // function to add new books on screen when form is submitted
    const clonedCard = bookCard.cloneNode(true);                        // clone a book card to put new info on it
    const newTitle = clonedCard.querySelector("#book-title");
    const newAuthor = clonedCard.querySelector("#book-author");
    const newPages = clonedCard.querySelector("#book-pages");
    const newRead = clonedCard.querySelector("#book-read");

    clonedCard.dataset.id = book.id;                                    // add id data attribute to cloned book card to indentify it on deletion    
    console.log(clonedCard.dataset.id)
    newTitle.textContent = book.title;
    newAuthor.textContent =book.author;
    newPages.textContent = book.pages;
    newRead.textContent = book.read;

    bookDisplay.append(clonedCard);
}


closeModal.addEventListener('click', (event) =>{
    event.preventDefault();
     newBookDialog.close();
    });


form.addEventListener('submit' , (event) => {
    event.preventDefault();

    const title = document.querySelector('input[name="title"]').value;
    const author = document.querySelector('input[name="author"]').value;
    const pages = document.querySelector('input[name="pages"]').value;
    const read = document.querySelector('input[name="read"]:checked').value;

    addBookToLibrary(title, author, pages, read);
    addBookToDisplay(myLibrary.at(-1));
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