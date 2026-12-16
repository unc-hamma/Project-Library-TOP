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


function Book(title, author, pages, read) {
	this.title = title;
	this.author = author;
	this.pages = pages;
	this.read = read;
}

Book.prototype.info = function () {
        if(!this.read)
            return this.title + " by " + this.author + ", " + this.pages + " pages." + " Not read yet." ;
        else 
            return this.title + " by " + this.author + ", " + this.pages + " pages." + " Read." ;	
    };

function addBookToLibrary (title, author, pages, read){
    const book = new Book(title, author, pages, read);
    book.id = crypto.randomUUID();
    myLibrary.push(book);
}

// addBookToLibrary("1984", "Orwell", 100, true);
// addBookToLibrary("Crime & Punishment", "Dostoevsky", 100, false);
// addBookToLibrary("Animal Farm", "Orwell", 100, true);
// addBookToLibrary("War & Peace", "Tolstoy", 100, true);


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

function addBookToDisplay(title, author, pages, read) {                 // function to add new books on screen when form is submitted
    const newCard = document.createElement('div');                      // create new book card to show the new books
    newCard.classList.add("book-card");
    const newTitle = document.createElement('h3');
    newCard.classList.add("book-title");
    const newAuthor = document.createElement('p');
    newCard.classList.add("book-author");
    const newPages = document.createElement('p');
    newCard.classList.add("book-pages");
    const newRead = document.createElement('p');
    newCard.classList.add("book-read");
    newTitle.textContent = title;
    newAuthor.textContent =author;
    newPages.textContent = pages;
    newRead.textContent = read;

    newCard.append(newTitle, newAuthor, newPages, newRead);
    bookDisplay.append(newCard);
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
    addBookToDisplay(title, author, pages, read);
})
