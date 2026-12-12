import { useEffect, useState } from "react";

import api from "../services/api";

export default function UserList() {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const response = await api.get("/users?page=1&page_size=20");

    if (response.data.items) {
      setUsers(response.data.items);
    } else {
      setUsers(response.data);
    }
  };

  const deleteUser = async (id) => {
    await api.delete(`/users/${id}`);

    loadUsers();
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>

              <td>{user.name}</td>

              <td>{user.email}</td>

              <td>
                <button onClick={() => deleteUser(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
