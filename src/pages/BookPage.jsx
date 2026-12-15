import { useState } from "react";
import { BookOpen, ShoppingCart } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Button from "../components/common/Button.jsx";
import { books } from "../data/books.js";
import { useCart } from "../hooks/useCart.js";

const formats = [
  { value: "physical", label: "Físico" },
  { value: "digital", label: "Digital" },
];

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

export default function BookPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selection, setSelection] = useState({
    bookId: id,
    format: "",
    added: false,
  });
  const selectedFormat = selection.bookId === id ? selection.format : "";
  const addedToCart = selection.bookId === id && selection.added;
  const book = books.find((item) => String(item.id) === id);

  if (!book)
    return (
      <section className="placeholder">
        <h1>Libro no encontrado</h1>
        <Link to="/books">Volver al catálogo</Link>
      </section>
    );

  const handleAddToCart = () => {
    if (!selectedFormat) return;
    addToCart(book, selectedFormat);
    setSelection({ bookId: id, format: selectedFormat, added: true });
  };

  return (
    <article className="book-page">
      <BookCover key={book.id} book={book} />

      <div className="book-page__details">
        <Link className="book-page__back link link--muted" to="/books">
          Volver al catálogo
        </Link>
        <span className="badge badge--neutral book-page__category">
          {book.category}
        </span>
        <header className="book-page__heading">
          <h1 className="text-headline-lg">{book.title}</h1>
          <p className="text-body-lg text-muted">de {book.author}</p>
        </header>

        <p className="book-page__rating">
          <span aria-hidden="true">★</span> {book.rating.toFixed(1)} / 5
          <span className="text-muted">
            {" "}
            ({book.num_reviews.toLocaleString("es-ES")} opiniones)
          </span>
        </p>

        <p className="book-page__description">{book.description}</p>

        <dl className="book-page__specs">
          <div>
            <dt>ISBN</dt>
            <dd>{book.ISBN}</dd>
          </div>
          <div>
            <dt>Publicado</dt>
            <dd>{book.release_date}</dd>
          </div>
          <div>
            <dt>Disponibilidad</dt>
            <dd>
              {book.stock > 0 ? `${book.stock} unidades` : "Sin existencias"}
            </dd>
          </div>
        </dl>

        <section className="book-page__purchase" aria-label="Opciones de compra">
          <p className="book-page__price">{book.price.toFixed(2)} €</p>
          <fieldset className="book-page__format-picker">
            <legend>Elige el formato</legend>
            <div className="book-page__format-options">
              {formats.map(({ value, label }) => {
                const available = book.format?.includes(value) ?? false;
                const unavailableMessage = available
                  ? undefined
                  : "No disponible";

                return (
                  <span
                    className="book-page__format-option"
                    key={value}
                    title={unavailableMessage}
                  >
                    <button
                      type="button"
                      className="book-page__format-button"
                      disabled={!available}
                      aria-pressed={selectedFormat === value}
                      onClick={() => {
                        setSelection({ bookId: id, format: value, added: false });
                      }}
                    >
                      {label}
                    </button>
                  </span>
                );
              })}
            </div>
          </fieldset>

          <Button
            type="button"
            className="book-page__add-button"
            disabled={!selectedFormat}
            onClick={handleAddToCart}
          >
            <ShoppingCart size={18} aria-hidden="true" />
            Añadir al carrito
          </Button>
          {addedToCart && (
            <p className="book-page__confirmation" role="status">
              Libro añadido al carrito en formato{" "}
              {selectedFormat === "physical" ? "físico" : "digital"}.
            </p>
          )}
        </section>
      </div>
    </article>
  );
}
