const titleInput = document.getElementById("titleInput");
const authorInput = document.getElementById("authorInput");
const ratingInput = document.getElementById("ratingInput");
const reviewInput = document.getElementById("reviewInput");
const addBookBtn = document.getElementById("addBookBtn");
const bookList = document.getElementById("bookList");
const emptyMessage = document.getElementById("emptyMessage");
const closeAppBtn = document.getElementById("closeAppBtn");

closeAppBtn.addEventListener("click", () => {
  window.close();
});

let books = JSON.parse(localStorage.getItem("bookshelfBooks")) || [];

function saveBooks() {
  localStorage.setItem("bookshelfBooks", JSON.stringify(books));
}

function addBook() {
  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const rating = Number(ratingInput.value);
  const review = reviewInput.value.trim();

  if (!title || !author) {
    alert("Please enter a book title and author.");
    return;
  }

  books.push({
    title,
    author,
    rating,
    review
  });

  saveBooks();
  renderBooks();

  titleInput.value = "";
  authorInput.value = "";
  ratingInput.value = "5";
  reviewInput.value = "";
}

function renderBooks() {
  bookList.innerHTML = "";
  emptyMessage.style.display = books.length === 0 ? "block" : "none";

  books.forEach((book, index) => {
    const spine = document.createElement("div");
    spine.className = "book-spine";

    const colors = ["#d98aa8", "#8fb8ee", "#91c7b1", "#d9b36a", "#b49ad9", "#ef9f76"];
    const height = 145 + (index % 4) * 18;

    spine.style.setProperty("--book-color", colors[index % colors.length]);
    spine.style.setProperty("--book-height", `${height}px`);

    spine.innerHTML = `
      <div class="book-title">${escapeHTML(book.title)}</div>
    `;

    spine.addEventListener("click", () => showBookDetail(book, index));

    bookList.appendChild(spine);
  });
}

function showBookDetail(book, index) {
  let detail = document.querySelector(".book-detail");

  if (!detail) {
    detail = document.createElement("div");
    detail.className = "book-detail";
    document.querySelector(".shelf-panel").appendChild(detail);
  }

  detail.innerHTML = `
    <h3>${escapeHTML(book.title)}</h3>
    <p>by ${escapeHTML(book.author)}</p>
    <p class="rating">${"★".repeat(book.rating)}${"☆".repeat(5 - book.rating)}</p>
    <p>${escapeHTML(book.review || "No review yet.")}</p>
    <button class="remove-btn">Remove Book</button>
  `;

  detail.querySelector(".remove-btn").addEventListener("click", () => {
    books.splice(index, 1);
    saveBooks();
    detail.remove();
    renderBooks();
  });
}

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, (character) => {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    }[character];
  });
}

addBookBtn.addEventListener("click", addBook);

renderBooks();