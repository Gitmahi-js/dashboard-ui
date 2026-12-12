import { useState } from "react";
import api from "../services/api";

export default function CreateUser({ refreshUsers }) {
  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const createUser = async () => {
    await api.post("/users", {
      name,
      email,
    });

    setName("");
    setEmail("");

    refreshUsers();
  };

  return (
    <div>
      <h3>Create User</h3>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <button onClick={createUser}>Save User</button>
    </div>
  );
}
