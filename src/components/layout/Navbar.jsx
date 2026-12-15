import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { useCart } from "../../hooks/useCart.js";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="site-brand" to="/">
          Relatos de Papel
        </Link>
        <nav className="site-nav" aria-label="Navegación principal">
          <Link to="/books">Catálogo</Link>
          <Link to="/checkout">Carrito ({totalItems})</Link>
          {isAuthenticated ? (
            <>
              <Link to="/profile">Mi perfil</Link>
              <button type="button" onClick={logout}>
                Cerrar sesión
              </button>
            </>
          ) : (
            <Link to="/login">Iniciar sesión</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
