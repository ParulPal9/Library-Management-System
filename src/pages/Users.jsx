import { useState } from "react";

function Users() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [users, setUsers] = useState([]);

  const addUser = () => {
    if (name === "" || mobile === "") return;

    const newUser = {
      id: Date.now(),
      name,
      mobile
    };

    setUsers([...users, newUser]);

    setName("");
    setMobile("");
  };

  const deleteUser = (id) => {
    setUsers(users.filter((item) => item.id !== id));
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>User Management</h1>

      <input
        placeholder="User Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Mobile Number"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
      />

      <br /><br />

      <button onClick={addUser}>Add User</button>

      <hr />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Mobile</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.mobile}</td>
              <td>
                <button onClick={() => deleteUser(item.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Users;