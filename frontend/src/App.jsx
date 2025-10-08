import { useState } from "react";
import "./App.css";

function App() {
  // Datos iniciales en memoria


  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");

  // Crear
  const addUser = () => {
    if (!newName || !newEmail) return;
    const newUser = {
      id: Date.now(),
      name: newName,
      email: newEmail,
    };
    setUsers([...users, newUser]);
    setNewName("");
    setNewEmail("");
  };

  // Eliminar
  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  // Actualizar (ejemplo: cambiar el email)
  const updateUser = (id) => {
    const updatedUsers = users.map((u) =>
      u.id === id ? { ...u, email: u.email + ".updated" } : u
    );
    setUsers(updatedUsers);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>CRUD en memoria 🚀</h1>

      <h2>Usuarios</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            <b>{u.name}</b> - {u.email}
            <button onClick={() => updateUser(u.id)} style={{ marginLeft: "10px" }}>
              ✏️ Editar
            </button>
            <button onClick={() => deleteUser(u.id)} style={{ marginLeft: "5px" }}>
              🗑 Eliminar
            </button>
          </li>
        ))}
      </ul>

      <h2>Agregar usuario</h2>
      <input
        type="text"
        placeholder="Nombre"
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        value={newEmail}
        onChange={(e) => setNewEmail(e.target.value)}
      />
      <button onClick={addUser}>➕ Agregar</button>
    </div>
  );
}

export default App;























































































  const [users, setUsers] = useState([
    { id: 1, name: "Juan Pérez", email: "juan@example.com" },
    { id: 2, name: "María García", email: "maria@example.com" },
    { id: 3, name: "Luis Huachaca", email: "luis@example.com" },
  ]);