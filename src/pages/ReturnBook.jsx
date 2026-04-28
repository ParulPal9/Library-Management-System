import { useState } from "react";

function ReturnBook() {
  const [user, setUser] = useState("");
  const [book, setBook] = useState("");
  const [date, setDate] = useState("");
  const [records, setRecords] = useState([]);

  const returnBook = () => {
    if (user === "" || book === "" || date === "") return;

    const selectedDate = new Date(date);
    const today = new Date();

    const diffTime = today - selectedDate;
    const lateDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    let fine = 0;

    if (lateDays > 7) {
      fine = (lateDays - 7) * 5;
    }

    const newRecord = {
      id: Date.now(),
      user,
      book,
      date,
      fine
    };

    setRecords([...records, newRecord]);

    setUser("");
    setBook("");
    setDate("");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Return Book</h1>

      <input
        placeholder="User Name"
        value={user}
        onChange={(e) => setUser(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Book Name"
        value={book}
        onChange={(e) => setBook(e.target.value)}
      />
      <br /><br />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <br /><br />

      <button onClick={returnBook}>Return Book</button>

      <hr />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>User</th>
            <th>Book</th>
            <th>Date</th>
            <th>Fine</th>
          </tr>
        </thead>

        <tbody>
          {records.map((item) => (
            <tr key={item.id}>
              <td>{item.user}</td>
              <td>{item.book}</td>
              <td>{item.date}</td>
              <td>₹{item.fine}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ReturnBook;