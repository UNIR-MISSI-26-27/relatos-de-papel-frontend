import { useState } from "react";
import { BookOpen, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../common/index.js";
import { getMaxQuantity } from "../../utils/cartRules.js";

const currency = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

const FORMAT_LABELS = {
  physical: "Libro físico",
  digital: "Libro digital",
};

export default function CartItem({
  book,
  format,
  quantity,
  updateQuantity,
  removeFromCart,
  onNavigate,
}) {
  const [imageUnavailable, setImageUnavailable] = useState(!book.cover);
  const formatLabel = FORMAT_LABELS[format] ?? null;
  const maxQuantity = getMaxQuantity(book, format);
  const isAtMax = quantity >= maxQuantity;

  return (
    <li className="cart-item">
      <div className="cart-item__cover">
        {imageUnavailable ? (
          <BookOpen size={19} strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <img
            src={book.cover}
            alt={`Portada de ${book.title}`}
            loading="lazy"
            onError={() => setImageUnavailable(true)}
          />
        )}
      </div>
      <div className="cart-item__info">
        <h3>
          <Link to={`/books/${book.id}`} onClick={onNavigate}>
            {book.title}
          </Link>
        </h3>
        <p>
          {book.author}
          {formatLabel ? ` · ${formatLabel}` : ""}
        </p>
      </div>
      <strong className="cart-item__total">
        {currency.format(book.price * quantity)}
      </strong>
      <div
        className="cart-item__quantity"
        role="group"
        aria-label={`Cantidad de ${book.title}`}
      >
        <Button
          size="sm"
          variant="ghost"
          aria-label={`Reducir cantidad de ${book.title}`}
          onClick={() => updateQuantity(book.id, quantity - 1, format)}
        >
          −
        </Button>
        <span>{quantity}</span>
        <Button
          size="sm"
          variant="ghost"
          aria-label={`Aumentar cantidad de ${book.title}`}
          title={isAtMax ? `Máximo disponible: ${maxQuantity}` : undefined}
          disabled={isAtMax}
          onClick={() => updateQuantity(book.id, quantity + 1, format)}
        >
          +
        </Button>
      </div>
      {isAtMax && (
        <p className="cart-item__stock-note">
          Solo{" "}
          {maxQuantity === 1
            ? "queda 1 unidad"
            : `quedan ${maxQuantity} unidades`}
        </p>
      )}
      <Button
        className="cart-item__remove"
        size="sm"
        variant="ghost"
        aria-label={`Quitar ${book.title} del carrito`}
        title="Quitar"
        onClick={() => removeFromCart(book.id, format)}
      >
        <Trash2 size={16} aria-hidden="true" />
      </Button>
    </li>
  );
}
