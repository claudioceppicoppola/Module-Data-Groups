// for the tests, do not modify this array of books
const books = [
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    alreadyRead: false,
    bookCoverImage: "https://blackwells.co.uk/jacket/l/9780465050659.jpg",
  },
  {
    title: "The Most Human Human",
    author: "Brian Christian",
    alreadyRead: true,
    bookCoverImage:
      "https://images-na.ssl-images-amazon.com/images/I/41m1rQjm5tL._SX322_BO1,204,203,200_.jpg",
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    alreadyRead: true,
    bookCoverImage: "https://blackwells.co.uk/jacket/l/9780135957059.jpg",
  },
];

const createBookItem = (book) => {
  const listItem = document.createElement("li");
  const infoElement = document.createElement("p");
  const coverImage = document.createElement("img");

  infoElement.textContent = `${book.title} by ${book.author}`;
  coverImage.src = book.bookCoverImage;
  listItem.style.backgroundColor = book.alreadyRead ? "green" : "red";

  listItem.appendChild(infoElement);
  listItem.appendChild(coverImage);

  return listItem;
};

const readingList = (bookCollection) => {
  const listContainer = document.getElementById("reading-list");

  if (!listContainer || !Array.isArray(bookCollection)) {
    return;
  }

  bookCollection.forEach((book) => {
    const item = createBookItem(book);
    listContainer.appendChild(item);
  });
};

readingList(books);


