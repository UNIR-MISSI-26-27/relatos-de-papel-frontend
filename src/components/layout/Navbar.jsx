import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { BookOpen, LogOut, ShoppingCart, User } from "lucide-react";
import CartDrawer from "../cart/CartDrawer.jsx";
import Badge from "../common/Badge.jsx";
import Button from "../common/Button.jsx";
import SearchBar from "../common/SearchBar.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { useCart } from "../../hooks/useCart.js";

function getNavLinkClass({ isActive }) {
  return isActive ? "site-nav-link site-nav-link--active" : "site-nav-link";
}

export default function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();

  const cartAriaLabel = `Carrito de compra con ${totalItems} ${
    totalItems === 1 ? "artículo" : "artículos"
  }`;

  return (
    <>
      <header className="site-header">
        <div className="page-shell site-header-top">
          <Link className="site-brand" to="/">
            <span className="site-brand__icon" aria-hidden="true">
              <BookOpen size={18} />
            </span>
            <span className="site-brand__name">Relatos de Papel</span>
          </Link>

          <div className="site-search" role="search" aria-label="Buscar libros">
            <SearchBar
              id="header-search-input"
              className="site-search__field"
              placeholder="Buscar libros por título..."
            />
            <Button type="button" variant="primary">
              Buscar
            </Button>
          </div>

          <div className="site-actions">
            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  className="button button--secondary button--sm"
                  aria-label="Mi perfil"
                  title={user?.email}
                >
                  <User size={16} aria-hidden="true" />
                  <span className="site-action-label">Mi perfil</span>
                </Link>
                <button
                  type="button"
                  className="button button--subtle button--sm"
                  aria-label="Cerrar sesión"
                  onClick={logout}
                >
                  <LogOut size={16} aria-hidden="true" />
                  <span className="site-action-label">Cerrar sesión</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="button button--secondary button--sm"
                aria-label="Iniciar sesión"
              >
                <User size={16} aria-hidden="true" />
                <span className="site-action-label">Iniciar sesión</span>
              </Link>
            )}

            <button
              type="button"
              className="button button--primary button--sm"
              aria-expanded={isCartOpen}
              aria-controls="cart-drawer"
              aria-label={cartAriaLabel}
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart size={16} aria-hidden="true" />
              <span className="site-action-label">Carrito</span>
              <Badge variant="numeric" aria-hidden="true">
                {totalItems}
              </Badge>
            </button>
          </div>
        </div>

        <nav className="site-nav-bar" aria-label="Navegación principal">
          <div className="page-shell site-nav-list">
            <NavLink to="/" end className={getNavLinkClass}>
              Inicio
            </NavLink>
            <NavLink to="/books" className={getNavLinkClass}>
              Catálogo
            </NavLink>
            {isAuthenticated && (
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `${getNavLinkClass({ isActive })} site-nav-link--end`
                }
              >
                Mi perfil
              </NavLink>
            )}
          </div>
        </nav>
      </header>

      <CartDrawer open={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
