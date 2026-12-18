import { useState } from "react";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ShoppingCart,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../common/index.js";
import { useCart } from "../../hooks/useCart.js";
import { getMaxQuantity } from "../../utils/cartRules.js";

const formats = [
  {
    value: "physical",
    label: "Libro físico (Tapa blanda)",
    description: "Envío en 24-48h",
  },
  {
    value: "digital",
    label: "Libro digital (EPUB/PDF)",
    description: "Acceso inmediato",
  },
];

const formatPrice = (price) =>
  new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(price);

function BookCover({ book }) {
  const [imageUnavailable, setImageUnavailable] = useState(!book.cover);

  return (
    <div className="book-page__cover">
      {imageUnavailable ? (
        <div
          className="book-page__cover-fallback"
          role="img"
          aria-label={`Portada no disponible para ${book.title}`}
        >
          <BookOpen size={56} strokeWidth={1.25} aria-hidden="true" />
          <span>{book.title}</span>
        </div>
      ) : (
        <img
          src={book.cover}
          alt={`Portada de ${book.title}`}
          onError={() => setImageUnavailable(true)}
        />
      )}
    </div>
  );
}

export default function BookDetail({ book }) {
  const { addToCart, items } = useCart();
  const bookId = String(book.id);
  const [selection, setSelection] = useState({
    bookId,
    format: "",
    added: false,
  });
  const selectedFormat = selection.bookId === bookId ? selection.format : "";
  const addedToCart = selection.bookId === bookId && selection.added;
  const physicalOutOfStock = selectedFormat === "physical" && book.stock <= 0;
  // Valores derivados del carrito: el botón se actualiza en cuanto cambia `items`.
  const maxQuantity = getMaxQuantity(book, selectedFormat);
  const quantityInCart =
    items.find(
      (item) => item.book.id === book.id && item.format === selectedFormat,
    )?.quantity ?? 0;
  const reachedCartLimit =
    Boolean(selectedFormat) &&
    !physicalOutOfStock &&
    quantityInCart >= maxQuantity;
  const rating = book.rating.toLocaleString("es-ES", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  const handleAddToCart = () => {
    if (!selectedFormat || physicalOutOfStock || reachedCartLimit) return;
    addToCart(book, selectedFormat);
    setSelection({ bookId, format: selectedFormat, added: true });
  };

  return (
    <div className="book-page">
      <nav className="book-page__breadcrumb" aria-label="Ruta de navegación">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <Link to="/books">Catálogo</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{book.title}</span>
      </nav>

      <section className="book-page__product" aria-labelledby="book-page-title">
        <div className="book-page__media">
          <BookCover key={book.id} book={book} />
          <span className="book-page__isbn">ISBN: {book.ISBN}</span>
        </div>

        <div className="book-page__details">
          <div className="book-page__meta">
            <span className="badge badge--neutral">{book.category}</span>
            <span
              className={`badge ${
                book.stock > 0 ? "badge--success" : "badge--error"
              }`}
            >
              {book.stock > 0
                ? `En stock (${book.stock} ${
                    book.stock === 1 ? "unidad" : "unidades"
                  })`
                : "Agotado (0 unidades)"}
            </span>
          </div>

          <header className="book-page__heading">
            <h1 className="text-headline-lg" id="book-page-title">
              {book.title}
            </h1>
            <p className="text-body-lg text-muted">por {book.author}</p>
          </header>

          <div
            className="book-page__rating"
            aria-label={`Valoración: ${rating} de 5, ${book.num_reviews.toLocaleString("es-ES")} valoraciones`}
          >
            <span className="book-page__stars" aria-hidden="true">
              {"★".repeat(Math.round(book.rating))}
              {"☆".repeat(5 - Math.round(book.rating))}
            </span>
            <span className="book-page__rating-value">{rating}</span>
            <span className="text-muted">
              ({book.num_reviews.toLocaleString("es-ES")} valoraciones de
              lectores)
            </span>
          </div>

          <p className="book-page__description">{book.description}</p>

          <fieldset className="book-page__format-picker">
            <legend>Selecciona el formato:</legend>
            <div className="book-page__format-options">
              {formats.map(({ value, label, description }) => {
                const available = book.format?.includes(value) ?? false;

                return (
                  <button
                    type="button"
                    className="book-page__format-button"
                    key={value}
                    disabled={!available}
                    title={available ? undefined : "No disponible"}
                    aria-pressed={selectedFormat === value}
                    onClick={() => {
                      setSelection({ bookId, format: value, added: false });
                    }}
                  >
                    <span className="book-page__format-copy">
                      <span className="book-page__format-label">{label}</span>
                      <span className="book-page__format-description">
                        {description}
                      </span>
                    </span>
                    <span className="book-page__format-price">
                      {formatPrice(book.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="book-page__purchase">
            <p className="book-page__price">{formatPrice(book.price)}</p>
            <div className="book-page__purchase-actions">
              <Button
                type="button"
                className="book-page__add-button"
                disabled={
                  !selectedFormat || physicalOutOfStock || reachedCartLimit
                }
                onClick={handleAddToCart}
              >
                <ShoppingCart size={18} aria-hidden="true" />
                {physicalOutOfStock
                  ? "Sin stock disponible"
                  : reachedCartLimit
                    ? "Máximo en el carrito"
                    : "Añadir al carrito"}
              </Button>
              <Link
                className="button button--secondary book-page__cart-link"
                to="/checkout"
              >
                Continuar con la compra
              </Link>
            </div>
          </div>

          {physicalOutOfStock && (
            <div
              className="book-page__alert book-page__alert--error"
              role="alert"
            >
              <AlertCircle size={20} aria-hidden="true" />
              <div>
                <strong>Producto temporalmente agotado</strong>
                <p>
                  No es posible añadir este ejemplar físico al carrito en este
                  momento. Selecciona la edición digital si está disponible.
                </p>
              </div>
            </div>
          )}

          {reachedCartLimit ? (
            <div
              className="book-page__alert book-page__alert--warning"
              role="status"
            >
              <AlertCircle size={20} aria-hidden="true" />
              <p>
                Todas las unidades disponibles (
                {quantityInCart}).
              </p>
              <Link to="/checkout">Continuar con la compra</Link>
            </div>
          ) : (
            addedToCart && (
              <div
                className="book-page__alert book-page__alert--success"
                role="status"
              >
                <CheckCircle2 size={20} aria-hidden="true" />
                <p>Libro añadido correctamente al carrito.</p>
                <Link to="/checkout">Continuar con la compra</Link>
              </div>
            )
          )}
        </div>
      </section>

      <section
        className="book-page__reviews"
        aria-labelledby="book-page-reviews-title"
      >
        <h2 className="text-headline-md" id="book-page-reviews-title">
          Valoraciones y comentarios
        </h2>
        <p>
          Las reseñas individuales aún no están disponibles. Consulta la
          valoración general mientras tanto.
        </p>
      </section>
    </div>
  );
}
