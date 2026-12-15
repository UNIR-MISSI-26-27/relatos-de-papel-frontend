import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../components/common/Button.jsx";
import Input from "../components/common/Input.jsx";
import { useAuth } from "../hooks/useAuth.js";

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      await login(form.get("email"), form.get("password"));
      navigate(location.state?.from?.pathname ?? "/profile", { replace: true });
    } catch (loginError) {
      setError(loginError.message);
    }
  }
  if (isAuthenticated)
    return (
      <section className="placeholder">
        <h1>Ya has iniciado sesión</h1>
      </section>
    );
  return (
    <section className="placeholder">
      <h1>Iniciar sesión</h1>
      <p>Cuenta de prueba: lector@relatos.test / relatos123</p>
      <form onSubmit={handleSubmit}>
        <p>
          <Input
            id="email"
            name="email"
            label="Correo electrónico"
            type="email"
            autoComplete="email"
            required
          />
        </p>
        <p>
          <Input
            id="password"
            name="password"
            label="Contraseña"
            type="password"
            autoComplete="current-password"
            required
          />
        </p>
        {error && <p role="alert">{error}</p>}
        <Button type="submit">Entrar</Button>
      </form>
    </section>
  );
}
