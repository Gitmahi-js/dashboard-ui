import CreateUser from "../components/CreateUser";
import UserList from "../components/UserList";

export default function Dashboard() {
  const logout = () => {
    localStorage.removeItem("token");

    window.location.reload();
  };

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1>Dashboard</h1>

      <button onClick={logout}>Logout</button>

      <hr />

      <CreateUser refreshUsers={() => window.location.reload()} />

      <hr />

      <UserList />
    </div>
  );
}
