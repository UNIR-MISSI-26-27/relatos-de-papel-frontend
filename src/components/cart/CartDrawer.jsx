import { Link } from "react-router-dom";
import { useCart } from "../../hooks/useCart.js";

export default function CartDrawer({ open, onClose }) {
  const { items, totalPrice, updateQuantity, removeFromCart, clearCart } =
    useCart();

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

        {items.length === 0 ? (
          <p className="cart-drawer-empty">
            Tu carrito est&aacute; vac&iacute;o.
          </p>
        ) : (
          <>
            <ul className="cart-drawer-items">
              {items.map(({ book, quantity }) => (
                <li className="cart-drawer-item" key={book.id}>
                  <div className="cart-drawer-item-info">
                    <h3>{book.title}</h3>
                    <p>{book.price.toFixed(2)} &#8364; / unidad</p>
                    <p>Importe: {(book.price * quantity).toFixed(2)} &#8364;</p>
                  </div>
                  <div className="cart-drawer-item-actions">
                    <div
                      className="cart-quantity-control"
                      aria-label={`Cantidad de ${book.title}`}
                    >
                      <button
                        type="button"
                        aria-label={`Reducir cantidad de ${book.title}`}
                        onClick={() => updateQuantity(book.id, quantity - 1)}
                      >
                        &minus;
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        aria-label={`Aumentar cantidad de ${book.title}`}
                        onClick={() => updateQuantity(book.id, quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(book.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </li>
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
