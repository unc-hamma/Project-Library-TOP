const myLibrary = [];
const bookTitle = document.querySelector(".book-title");
const bookAuthor = document.querySelector(".book-author");
const bookPages = document.querySelector(".book-pages");
const bookCard = document.querySelector(".book-card");
const bookDisplay = document.querySelector(".book-display");


function Book(title, author, pages, read) {
	this.title = title;
	this.author = author;
	this.pages = pages;
	this.read = read;
	// this.info = function () {
    //     if(!read)
    //         return this.title + " by " + this.author + ", " + this.pages + " pages" + " not read yet." ;
    //     else 
    //         return this.title + " by " + this.author + ", " + this.pages + " pages" + "  read." ;	
    // };
}

Book.prototype.info = function () {
        if(!this.read)
            return this.title + " by " + this.author + ", " + this.pages + " pages." + " Not read yet." ;
        else 
            return this.title + " by " + this.author + ", " + this.pages + " pages." + " Read." ;	
    };

function addBookToLbrary (title, author, pages, read){
    const book = new Book(title, author, pages, read);
    book.id = crypto.randomUUID();
    myLibrary.push(book);
}

addBookToLbrary("1984", "Orwell", 100, true);
addBookToLbrary("Crime & Punishment", "Dostoevsky", 100, false);
addBookToLbrary("Animal Farm", "Orwell", 100, true);
addBookToLbrary("War & Peace", "Tolstoy", 100, true);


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