import { useState } from "react";

function IssueBook() {
  const [user, setUser] = useState("");
  const [book, setBook] = useState("");
  const [date, setDate] = useState("");
  const [records, setRecords] = useState([]);

  const issueBook = () => {
    if (user === "" || book === "" || date === "") return;

    const newRecord = {
      user,
      book,
      date,
      id: Date.now()
    };

    setRecords([...records, newRecord]);

    setUser("");
    setBook("");
    setDate("");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Issue Book</h1>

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

      <button onClick={issueBook}>Issue Book</button>

      <hr />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>User</th>
            <th>Book</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {records.map((item) => (
            <tr key={item.id}>
              <td>{item.user}</td>
              <td>{item.book}</td>
              <td>{item.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default IssueBook;