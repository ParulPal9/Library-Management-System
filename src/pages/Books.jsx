import { useState, useEffect } from "react";

function Books() {
  const [bookName, setBookName] = useState("");
  const [author, setAuthor] = useState("");
  const [qty, setQty] = useState("");

  const [books, setBooks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const savedBooks = JSON.parse(localStorage.getItem("books")) || [];
    setBooks(savedBooks);
  }, []);

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  const addBook = () => {
    if (bookName === "" || author === "" || qty === "") return;

    const newBook = {
      name: bookName,
      author: author,
      qty: qty
    };

    setBooks([...books, newBook]);

    setBookName("");
    setAuthor("");
    setQty("");
  };

  const deleteBook = (index) => {
    const updated = books.filter((item, i) => i !== index);
    setBooks(updated);
  };

  const editBook = (index) => {
    setBookName(books[index].name);
    setAuthor(books[index].author);
    setQty(books[index].qty);
    setEditIndex(index);
  };

  const updateBook = () => {
    const updated = [...books];

    updated[editIndex] = {
      name: bookName,
      author: author,
      qty: qty
    };

    setBooks(updated);

    setBookName("");
    setAuthor("");
    setQty("");
    setEditIndex(null);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Books Management</h1>

      <input
        placeholder="Book Name"
        value={bookName}
        onChange={(e) => setBookName(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Quantity"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
      />
      <br /><br />

      {editIndex === null ? (
        <button onClick={addBook}>Add Book</button>
      ) : (
        <button onClick={updateBook}>Update Book</button>
      )}

      <hr />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Book</th>
            <th>Author</th>
            <th>Qty</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {books.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.author}</td>
              <td>{item.qty}</td>
              <td>
                <button onClick={() => editBook(index)}>Edit</button>
                <button onClick={() => deleteBook(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Books;