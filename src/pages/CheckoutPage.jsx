import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";

export default function CheckoutPage() {
  const { items, totalPrice, updateQuantity, removeFromCart, clearCart } =
    useCart();
  return (
    <section className="placeholder">
      <h1>Carrito y compra</h1>
      {items.length === 0 ? (
        <p>
          Tu carrito está vacío. <Link to="/books">Explora el catálogo.</Link>
        </p>
      ) : (
        <>
          <ul>
            {items.map(({ book, quantity }) => (
              <li key={book.id}>
                {book.title} · {book.price.toFixed(2)} €{" "}
                <label>
                  Cantidad{" "}
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(event) =>
                      updateQuantity(book.id, event.target.value)
                    }
                  />
                </label>
                <button type="button" onClick={() => removeFromCart(book.id)}>
                  Quitar
                </button>
              </li>
            ))}
          </ul>
          <p>Total: {totalPrice.toFixed(2)} €</p>
          <button type="button" onClick={clearCart}>
            Vaciar carrito
          </button>
          <p>El flujo de pago se implementará en una siguiente iteración.</p>
        </>
      )}
    </section>
  );
}
