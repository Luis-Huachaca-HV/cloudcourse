import { useEffect, useState } from "react";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState("");
    useEffect(() => {
fetch(`${import.meta.env.VITE_API_URL}/`)
      .then((res) => res.text())
      .then((data) => setMessage(data))
      .catch(() => setMessage("❌ Error conectando al backend"));
  }, []);


  return (
    <div>
      <h1>Frontend 🚀 (Vite + React)</h1>
      <p>{message}</p>
    </div>
  );
}

export default App
