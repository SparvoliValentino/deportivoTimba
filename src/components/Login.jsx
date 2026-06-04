import { useState } from "react";
import "./Login.css";

const PASSWORD = "timbafc";

export default function Login({ onLogin }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input === PASSWORD) {
      onLogin();
    } else {
      setError(true);
      setInput("");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Deportivo Timba</h1>
        <p>Ingresá la contraseña para acceder al creador de equipo</p>
        <input
          type="password"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setError(false);
          }}
          placeholder="Contraseña"
          autoFocus
        />
        {error && <span className="error">Contraseña incorrecta</span>}
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}
