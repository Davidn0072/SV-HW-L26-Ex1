import { useState } from 'react'
import './App.css'
import type { Book } from "./models/model"
import { Genre } from "./models/model"

// פונקציה להוספת ספר למערך
function addBook(books: Book[], newBook: Book): Book[] {
  return [...books, newBook];
}

// פונקציה לחיפוש ספרים לפי ז'אנר
function searchByGenre(books: Book[], genre: Genre): Book[] {
  return books.filter(book => book.genre === genre);
}

function App() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publishedDate, setPublishedDate] = useState("");
  const [available, setAvailable] = useState(true);
  const [genre, setGenre] = useState<Genre>(Genre.Fiction);

  const [books, setBooks] = useState<Book[]>([
    { title: "1984", author: "George Orwell", publishedDate: new Date("1949-06-08"), available: true, genre: Genre.Fiction },
    { title: "The Hobbit", author: "J. R. R. Tolkien", publishedDate: new Date("1937-09-21"), available: false, genre: Genre.Fantasy },
    { title: "Dune", author: "Frank Herbert", publishedDate: new Date("1965-08-01"), available: true, genre: Genre.ScienceFiction },
    { title: "Steve Jobs", author: "Walter Isaacson", publishedDate: new Date("2011-10-24"), available: true, genre: Genre.Biography },
    { title: "Sapiens", author: "Yuval Noah Harari", publishedDate: new Date("2011-01-01"), available: false, genre: Genre.NonFiction },
  ]);

  const [searchGenre, setSearchGenre] = useState<Genre | "">(""); // למעקב אחר הז'אנר לחיפוש
  const [searchResults, setSearchResults] = useState<Book[]>(books); // תוצאות החיפוש

  const [TitleUpdAv, setTitleUpdAv] = useState(""); // למעקב אחר הז'אנר לחיפוש
  const [AvailableUpdAv, setAvailableUpdAv] = useState(false); // למעקב אחר הז'אנר לחיפוש
  //const [AvailableUpdAvs, setAvailableUpdAvs] = useState<Book[]>(books); // תוצאות החיפוש


  function validateInputs(values: { title: string; author: string; publishedDate: string; genre: Genre }) {
    return {
      title: values.title.trim().length > 0,
      author: values.author.trim().length > 0,
      publishedDate: !isNaN(new Date(values.publishedDate).getTime()),
      genre: values.genre !== Genre.nullGenere,
    };
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = validateInputs({ title, author, publishedDate, genre });
    if (!Object.values(isValid).every(v => v)) {
      alert("יש שדות לא תקינים!");
      return;
    }

    const newBook: Book = {
      title,
      author,
      publishedDate: new Date(publishedDate),
      available,
      genre,
    };

    const updatedBooks = addBook(books, newBook);
    setBooks(updatedBooks);
    setSearchResults(updatedBooks); // גם לעדכן תוצאות חיפוש כדי שהספר החדש יופיע

    // איפוס הטופס
    setTitle("");
    setAuthor("");
    setPublishedDate("");
    setAvailable(true);
    setGenre(Genre.nullGenere);
  };

  // פונקציית חיפוש
  const handleSearch = () => {
    if (searchGenre === "") {
      setSearchResults(books); // אם לא נבחר ז'אנר, להראות את כל הספרים
    } else {
      const results = searchByGenre(books, searchGenre as Genre);
      setSearchResults(results);
    }
  };

  const handleUpdAv = () => {
    if (TitleUpdAv === "") {
      alert("Please enter a book name.")
      return;
    } else {
      if (searchGenre === "") {
        setSearchResults(books); // אם לא נבחר ז'אנר, להראות את כל הספרים
      } else {
        setBooks(prevBooks => prevBooks.map(b =>
          b.title === searchGenre ? { ...b, available: AvailableUpdAv } : b
        ));

      }
    };

    return (
      <div>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Title:</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div>
            <label>Author:</label>
            <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} />
          </div>

          <div>
            <label>Published Date:</label>
            <input type="date" value={publishedDate} onChange={(e) => setPublishedDate(e.target.value)} />
          </div>

          <div>
            <label>Available:</label>
            <input type="checkbox" checked={available} onChange={(e) => setAvailable(e.target.checked)} />
          </div>

          <div>
            <label>Genre:</label>
            <select value={genre} onChange={(e) => setGenre(e.target.value as Genre)}>
              <option value="">Select Genre</option>
              <option value={Genre.Fiction}>Fiction</option>
              <option value={Genre.NonFiction}>Non-Fiction</option>
              <option value={Genre.Biography}>Biography</option>
              <option value={Genre.ScienceFiction}>Science Fiction</option>
              <option value={Genre.Fantasy}>Fantasy</option>
            </select>
          </div>

          <button type="submit">Add Book</button>
        </form>

        <hr />

        {/* חיפוש ספרים לפי ז'אנר */}
        <div>
          <label>Search by Genre:</label>
          <select value={searchGenre} onChange={(e) => setSearchGenre(e.target.value as Genre | "")}>

            <option value="">All</option>
            <option value={Genre.Fiction}>Fiction</option>
            <option value={Genre.NonFiction}>Non-Fiction</option>
            <option value={Genre.Biography}>Biography</option>
            <option value={Genre.ScienceFiction}>Science Fiction</option>
            <option value={Genre.Fantasy}>Fantasy</option>
          </select>
          <button type="button" onClick={handleSearch}>Search</button>
        </div>

        <hr />
        <div>
          <label>Update  available:</label>

          <div>
            <label>Title:</label>
            <input type="text" value={TitleUpdAv} onChange={(e) => setTitleUpdAv(e.target.value)} />
          </div>
          <div>
            <label>Available:</label>
            <input type="checkbox" checked={AvailableUpdAv} onChange={(e) => setAvailableUpdAv(e.target.checked)} />
          </div>

          <button type="button" onClick={handleUpdAv}>Search</button>
        </div>

        <h2>Books:</h2>
        <ul>
          {searchResults.map((b, idx) => (
            <li key={idx}>
              {b.title} by {b.author} - {b.publishedDate.toDateString()} - {b.genre} - {b.available ? "Available" : "Not Available"}
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
export default App;
