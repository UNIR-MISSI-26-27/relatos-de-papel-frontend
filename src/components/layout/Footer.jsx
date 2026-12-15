import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

export default function Footer() {
  const { isAuthenticated } = useAuth();

  return (
    <footer className="site-footer">
      <div className="page-shell site-footer-grid">
        <div className="site-footer-col">
          <span className="text-title-md">Relatos de Papel</span>
          <p className="text-body-md text-muted">
            Librería online para ediciones impresas y lectura digital inmediata.
          </p>
        </div>

        <div className="site-footer-col">
          <span className="site-footer-heading">Tienda</span>
          <Link to="/" className="site-footer-link">
            Inicio
          </Link>
          <Link to="/books" className="site-footer-link">
            Catálogo
          </Link>
          <Link to="/checkout" className="site-footer-link">
            Proceso de compra
          </Link>
        </div>

        <div className="site-footer-col">
          <span className="site-footer-heading">Cuenta</span>
          {isAuthenticated ? (
            <Link to="/profile" className="site-footer-link">
              Mi perfil
            </Link>
          ) : (
            <Link to="/login" className="site-footer-link">
              Iniciar sesión
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
