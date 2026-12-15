import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import Alert from "../components/common/Alert.jsx";
import Button from "../components/common/Button.jsx";
import Input from "../components/common/Input.jsx";
import { useAuth } from "../hooks/useAuth.js";
import "../styles/auth.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getRedirectPath(locationState) {
  const from = locationState?.from;
  if (!from?.pathname || from.pathname === "/login") {
    return "/profile";
  }
  return `${from.pathname}${from.search ?? ""}${from.hash ?? ""}`;
}

function getProtectedRouteNotice(pathname) {
  if (!pathname || pathname === "/login") {
    return "";
  }
  if (pathname.startsWith("/checkout")) {
    return "Para continuar con tu compra, inicia sesión con tu cuenta.";
  }
  if (pathname.startsWith("/profile")) {
    return "Para consultar tu perfil y tus pedidos, inicia sesión con tu cuenta.";
  }
  return "Para acceder a esta sección, inicia sesión con tu cuenta.";
}

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({ email: "", password: "" });
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectPath = getRedirectPath(location.state);
  const returnNotice = getProtectedRouteNotice(location.state?.from?.pathname);
  const hasReturnDestination = Boolean(returnNotice);

  if (isAuthenticated) {
    return <Navigate to={redirectPath} replace />;
  }

  function validateFields() {
    const trimmedEmail = email.trim();
    const nextErrors = { email: "", password: "" };

    if (!trimmedEmail) {
      nextErrors.email = "Introduce tu correo electrónico.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Introduce un correo electrónico válido.";
    }

    if (!password) {
      nextErrors.password = "Introduce tu contraseña.";
    }

    setFieldErrors(nextErrors);
    return !nextErrors.email && !nextErrors.password;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError("");

    if (!validateFields()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate(redirectPath, { replace: true });
    } catch (loginError) {
      setSubmitError(
        loginError instanceof Error
          ? loginError.message
          : "No se pudo iniciar sesión. Inténtalo de nuevo.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <section
        className="card card--lg auth-card"
        aria-labelledby="login-heading"
      >
        <header className="card__header">
          <h1 id="login-heading" className="text-headline-lg">
            Inicio de sesión
          </h1>
          <p className="text-body-md text-muted">
            Accede con tu cuenta para continuar con tu compra o consultar tus
            pedidos.
          </p>
        </header>

        {hasReturnDestination && <Alert variant="info">{returnNotice}</Alert>}

        {submitError && <Alert variant="error">{submitError}</Alert>}

        <form className="form" onSubmit={handleSubmit} noValidate>
          <Input
            id="login-email"
            name="email"
            label="Correo electrónico"
            type="email"
            autoComplete="email"
            placeholder="lector@relatos.test"
            value={email}
            error={fieldErrors.email}
            disabled={isSubmitting}
            onChange={(event) => {
              setEmail(event.target.value);
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: "" }));
              }
              if (submitError) setSubmitError("");
            }}
            required
          />

          <Input
            id="login-password"
            name="password"
            label="Contraseña"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Introduce tu contraseña"
            value={password}
            error={fieldErrors.password}
            disabled={isSubmitting}
            onChange={(event) => {
              setPassword(event.target.value);
              if (fieldErrors.password) {
                setFieldErrors((prev) => ({ ...prev, password: "" }));
              }
              if (submitError) setSubmitError("");
            }}
            endAdornment={
              <button
                type="button"
                className="field__toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
                aria-pressed={showPassword}
                disabled={isSubmitting}
              >
                {showPassword ? (
                  <EyeOff size={18} aria-hidden="true" />
                ) : (
                  <Eye size={18} aria-hidden="true" />
                )}
              </button>
            }
            required
          />

          <div className="form__actions">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={isSubmitting}
            >
              {isSubmitting
                ? "Iniciando sesión…"
                : hasReturnDestination
                  ? "Acceder y continuar"
                  : "Iniciar sesión"}
            </Button>
          </div>
        </form>

        <div className="auth-demo-box" aria-label="Credenciales de prueba">
          <p className="auth-demo-box__title">Cuenta local de prueba</p>
          <p className="auth-demo-box__creds">
            lector@relatos.test · relatos123
          </p>
        </div>

        <footer className="card__footer auth-footer">
          <Link to="/books" className="link link--sm">
            Explorar catálogo
          </Link>
          <Link to="/" className="link link--sm link--muted">
            Volver al inicio
          </Link>
        </footer>
      </section>
    </div>
  );
}
