let btnColor = "#409D69";

const mylibrary = [];

function Book(title, author, id) {
    this.title = title;
    this.author = author;
    this.id = id;
    this.read = false;
}

Book.prototype.setRead = function(readStatus) {
    this.read = readStatus;
}

function randomID() {
    return (crypto.randomUUID()).slice(0, 8);
}

function addBookToLibrary(title, author) {
    var id = randomID();
    const b1 = new Book(title, author, id);
    mylibrary.push(b1);
}

function displayBooks() {
    let container = document.querySelector(".card-container");
    container.replaceChildren();
    for (const item of mylibrary) {
        let card = createCardElement(item.title, item.author, item.id, item.read);
        container.appendChild(card);
    }
}

//returns a cardElement
function createCardElement(title, author, id, read) {
    let card = document.createElement("div");
    card.classList.add("card");
    card.setAttribute("data-id", id);

    let titleDiv = document.createElement("div");
    let authorDiv = document.createElement("div");
    let idDiv = document.createElement("div");

    titleDiv.classList.add("title");
    authorDiv.classList.add("author");
    idDiv.classList.add("id");

    titleDiv.innerText = title;
    authorDiv.innerText = author;
    idDiv.innerText = id;

    card.appendChild(titleDiv);
    card.appendChild(authorDiv);
    card.appendChild(idDiv);

    let delBtn = document.createElement("button");
    delBtn.classList.add("delete-button");
    delBtn.innerText = "X";
    card.appendChild(delBtn);

    let readBtn = document.createElement("button");

    readBtn.classList.add("read-status-label");
    if (read) {
        readBtn.style.backgroundColor = "#333333";
        readBtn.innerText = "Read";
    }
    else{
        readBtn.style.backgroundColor = btnColor;
        readBtn.innerText = "Want to Read";
    }

    card.appendChild(readBtn);

    return card;
}



//Handling AddBookForm
let form = document.querySelector("#add-book-form");
let submit_btn = document.querySelector("#submit-btn_form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!checkTitleInput()) {
        showTitleError();
        return;
    }

    if (!checkAuthorInput()) {
        showAuthorError();
        return;
    }

    handleForm(e);
    form.reset();
});

function handleForm(e) {
    const formData = new FormData(form);
    const title = formData.get("title");
    const author = formData.get("author");

    if (!title || !author)
        return;

    addBookToLibrary(title, author);
    displayBooks();
}

//handling inputs
document.addEventListener("click", (e) => HandleClick(e));

function HandleClick(e) {
    if (e.target.classList.contains("delete-button"))
        deleteCard(e.target.parentElement);
    
    else if (e.target.classList.contains("read-status-label")) {
        toggleRead(e.target.parentElement);
    }
    else
        return;

    displayBooks();
}

function toggleRead(card) {
    let pos = getPosition(card.getAttribute("data-id"));

    mylibrary[pos].read = !mylibrary[pos].read;
}

//delete the card whose element is passed 
function deleteCard(card) {
    if (card == null) return;
    
    let id = card.getAttribute("data-id");
    console.log(`card with id "${id}" clicked`);
    
    let pos = getPosition(id);
    if (pos == null)
        return;
    
    console.log(`clicked card is at postion ${pos}`);
    
    mylibrary.splice(pos, 1);
}

function getPosition(id) {
    for (let i = 0; i < mylibrary.length; i++) {
        if (mylibrary[i].id == id) {
            return i;
        }
    }
    
    return null;
}


//Test Data
function addTestData() {
    addBookToLibrary("The Hobbit", "J.R.R. Tolkein");
    addBookToLibrary("Red Rising", "Pierce Brown");
    addBookToLibrary("Alchemist", "Paulo Coelho");
    addBookToLibrary("Atomic Habits", "James Clear");
    addBookToLibrary("Dark Matter", "Blake Crouch");
    addBookToLibrary("Devotion of Suspect X", "Keigo Higashino");
    displayBooks();
}
addTestData();


// form validation
const titleInput = document.querySelector("#title_form");
const authorInput = document.querySelector("#author_form");

function checkTitleInput() {
    return titleInput.value.trim().length != 0;
}

function checkAuthorInput() {
    return authorInput.value.trim().length != 0;
}


function showTitleError() {
    alert("Title can't be Empty");
}

function showAuthorError() {
    alert("Author Name can't be Empty");
}