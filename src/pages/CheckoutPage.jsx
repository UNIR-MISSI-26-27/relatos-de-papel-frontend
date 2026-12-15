import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";

export default function CheckoutPage() {
  const { items, totalPrice } = useCart();

  return (
    <section className="placeholder">
      <h1>Proceso de compra</h1>
      {items.length === 0 ? (
        <p>
          Tu carrito est&aacute; vac&iacute;o.{" "}
          <Link to="/books">Explora el cat&aacute;logo.</Link>
        </p>
      ) : (
        <>
          <ul>
            {items.map(({ book, quantity }) => (
              <li key={book.id}>
                {book.title} &#183; {quantity} &times; {book.price.toFixed(2)}{" "}
                &#8364;
              </li>
            ))}
          </ul>
          <p>Total: {totalPrice.toFixed(2)} &#8364;</p>
          <p>
            La confirmaci&oacute;n y el pago se implementar&aacute;n en una
            siguiente iteraci&oacute;n.
          </p>
        </>
      )}
    </section>
  );
}
