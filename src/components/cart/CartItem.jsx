import { BookOpen, Trash2 } from "lucide-react";
import { Button } from "../common/index.js";

const currency = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

export default function CartItem({
  book,
  quantity,
  updateQuantity,
  removeFromCart,
}) {
  return (
    <li className="cart-item">
      <div className="cart-item__cover" aria-hidden="true">
        <BookOpen size={19} strokeWidth={1.5} />
      </div>
      <div className="cart-item__info">
        <h3>{book.title}</h3>
        <p>{book.author}</p>
      </div>
      <strong className="cart-item__total">
        {currency.format(book.price * quantity)}
      </strong>
      <div className="cart-item__quantity" role="group" aria-label={`Cantidad de ${book.title}`}>
        <Button
          size="sm"
          variant="ghost"
          aria-label={`Reducir cantidad de ${book.title}`}
          onClick={() => updateQuantity(book.id, quantity - 1)}
        >
          −
        </Button>
        <span>{quantity}</span>
        <Button
          size="sm"
          variant="ghost"
          aria-label={`Aumentar cantidad de ${book.title}`}
          onClick={() => updateQuantity(book.id, quantity + 1)}
        >
          +
        </Button>
      </div>
      <Button
        className="cart-item__remove"
        size="sm"
        variant="ghost"
        aria-label={`Quitar ${book.title} del carrito`}
        title="Quitar"
        onClick={() => removeFromCart(book.id)}
      >
        <Trash2 size={16} aria-hidden="true" />
      </Button>
    </li>
  );
}
