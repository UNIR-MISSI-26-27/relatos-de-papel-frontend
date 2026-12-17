import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  BookOpen,
  ChevronDown,
  LogOut,
  ShoppingCart,
  User,
} from "lucide-react";
import CartDrawer from "../cart/CartDrawer.jsx";
import { Badge, Button, Modal } from "../common/index.js";
import { useAuth } from "../../hooks/useAuth.js";
import { useCart } from "../../hooks/useCart.js";

function getNavLinkClass({ isActive }) {
  return isActive ? "site-nav-link site-nav-link--active" : "site-nav-link";
}

export default function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const userMenuRef = useRef(null);
  const userMenuTriggerRef = useRef(null);
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();

  useEffect(() => {
    if (!isUserMenuOpen) return undefined;

    function handlePointerDown(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsUserMenuOpen(false);
        userMenuTriggerRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isUserMenuOpen]);

  const cartAriaLabel = `Carrito de compra con ${totalItems} ${
    totalItems === 1 ? "artículo" : "artículos"
  }`;

  function handleConfirmLogout() {
    setIsLogoutModalOpen(false);
    logout();
    navigate("/login", { replace: true });
  }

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

          <div className="site-actions">
            {isAuthenticated ? (
              <div className="user-menu" ref={userMenuRef}>
                <button
                  ref={userMenuTriggerRef}
                  type="button"
                  className="button button--secondary button--sm user-menu__trigger"
                  aria-haspopup="menu"
                  aria-expanded={isUserMenuOpen}
                  aria-controls="user-menu-dropdown"
                  aria-label="Menú de usuario"
                  title={user?.email}
                  onClick={() => setIsUserMenuOpen((open) => !open)}
                >
                  <User size={16} aria-hidden="true" />
                  <span className="site-action-label">
                    {user?.name || "Mi cuenta"}
                  </span>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`user-menu__chevron ${
                      isUserMenuOpen ? "user-menu__chevron--open" : ""
                    }`.trim()}
                  />
                </button>

                <div
                  id="user-menu-dropdown"
                  className={`user-menu__dropdown ${
                    isUserMenuOpen ? "user-menu__dropdown--open" : ""
                  }`.trim()}
                  role="menu"
                  aria-label="Opciones de usuario"
                  aria-hidden={!isUserMenuOpen}
                >
                  {user && (
                    <div className="user-menu__header">
                      <span className="user-menu__name">{user.name}</span>
                      <span className="user-menu__email">{user.email}</span>
                    </div>
                  )}
                  <Link
                    to="/profile"
                    role="menuitem"
                    tabIndex={isUserMenuOpen ? 0 : -1}
                    className="user-menu__item"
                    onClick={() => setIsUserMenuOpen(false)}
                  >
                    <User size={16} aria-hidden="true" />
                    <span>Mi perfil</span>
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    tabIndex={isUserMenuOpen ? 0 : -1}
                    className="user-menu__item user-menu__item--danger"
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      setIsLogoutModalOpen(true);
                    }}
                  >
                    <LogOut size={16} aria-hidden="true" />
                    <span>Cerrar sesión</span>
                  </button>
                </div>
              </div>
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
              onClick={() => {
                setIsUserMenuOpen(false);
                setIsCartOpen(true);
              }}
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
          </div>
        </nav>
      </header>

      <CartDrawer open={isCartOpen} onClose={() => setIsCartOpen(false)} />

      <Modal
        open={isLogoutModalOpen}
        title="¿Quieres cerrar sesión?"
        onClose={() => setIsLogoutModalOpen(false)}
        footer={
          <>
            <Button
              variant="secondary"
              autoFocus
              onClick={() => setIsLogoutModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button variant="danger" onClick={handleConfirmLogout}>
              Cerrar sesión
            </Button>
          </>
        }
      >
        <p className="text-body-md text-muted">
          Si cierras sesión, tendrás que volver a identificarte para acceder a
          tu cuenta.
        </p>
      </Modal>
    </>
  );
}
