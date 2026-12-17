import { Link } from "react-router-dom";
import CartItem from "./CartItem.jsx";
import { useCart } from "../../hooks/useCart.js";
// INICIO DEMO_CARRITO
import { Button } from "../common/index.js";
import { books } from "../../data/books.js";
// FIN DEMO_CARRITO

export default function CartDrawer({ open, onClose }) {
  const {
    items,
    totalPrice,
    updateQuantity,
    removeFromCart,
    clearCart,
    addToCart, // DEMO_CARRITO
  } = useCart();

  // INICIO DEMO_CARRITO
  function fillDemoCart() {
    const existingIds = new Set(items.map(({ book }) => book.id));
    const missing = Math.max(0, 3 - existingIds.size);

    books
      .filter((book) => book.stock > 0 && !existingIds.has(book.id))
      .slice(0, missing)
      .forEach((book) => addToCart(book, book.format?.[0]));
  }
  // FIN DEMO_CARRITO

  if (!open) return null;

  return (
    <div
      className="cart-drawer-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        id="cart-drawer"
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        <header className="cart-drawer-header">
          <h2 id="cart-drawer-title">Tu carrito</h2>
          <button type="button" onClick={onClose} aria-label="Cerrar carrito">
            &times;
          </button>
        </header>

        {/* INICIO DEMO_CARRITO */}
        {import.meta.env.DEV && items.length < 3 && (
          <Button
            variant="secondary"
            size="sm"
            className="cart-drawer-demo"
            onClick={fillDemoCart}
          >
            Añadir libros de prueba
          </Button>
        )}
        {/* FIN DEMO_CARRITO */}

        {items.length === 0 ? (
          <p className="cart-drawer-empty">
            Tu carrito est&aacute; vac&iacute;o.
          </p>
        ) : (
          <>
            <ul className="cart-drawer-items">
              {items.map(({ book, format, quantity }) => (
                <CartItem
                  key={`${book.id}-${format ?? "default"}`}
                  book={book}
                  format={format}
                  quantity={quantity}
                  updateQuantity={updateQuantity}
                  removeFromCart={removeFromCart}
                  onNavigate={onClose}
                />
              ))}
            </ul>

            <footer className="cart-drawer-footer">
              <p className="cart-drawer-total">
                <span>Total</span>
                <strong>{totalPrice.toFixed(2)} &#8364;</strong>
              </p>
              <button
                className="button button--secondary"
                type="button"
                onClick={clearCart}
              >
                Vaciar carrito
              </button>
              <Link className="button" to="/checkout" onClick={onClose}>
                Continuar con la compra
              </Link>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
