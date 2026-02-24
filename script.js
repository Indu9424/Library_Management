let searchInputEl = document.getElementById("searchInput");
let searchResultsEl = document.getElementById("searchResults");
let spinnerEl = document.getElementById("spinner");

function appendBook(book) {
    let {
        imageLink,
        author
    } = book;

    let resultItemEl = document.createElement("div");
    resultItemEl.classList.add("result-item");

    let imageEl = document.createElement("img");
    imageEl.src = imageLink;
    imageEl.alt = "Book Image";
    imageEl.classList.add("book-image");

    let authorEl = document.createElement("p");
    authorEl.textContent = author;
    authorEl.classList.add("author");

    resultItemEl.appendChild(imageEl);
    resultItemEl.appendChild(authorEl);

    searchResultsEl.appendChild(resultItemEl);
}

function displayResults(results) {
    if (results.length === 0) {
        searchResultsEl.textContent = "No results found";
        return;
    }

    results.forEach(appendBook);
}

function searchBooks(event) {
    if (event.key === "Enter") {
        spinnerEl.classList.remove("d-none");
        searchResultsEl.textContent = "";

        let searchValue = searchInputEl.value;

        fetch("https://apis.ccbp.in/book-store?title=" + searchValue)
            .then((response) => response.json())
            .then((data) => {
                displayResults(data.search_results);
                spinnerEl.classList.add("d-none");
            });
    }
}

searchInputEl.addEventListener("keydown", searchBooks);