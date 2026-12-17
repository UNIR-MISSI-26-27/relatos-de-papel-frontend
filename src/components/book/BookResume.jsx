import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const formatPrice = (price) =>
  new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(price);

export default function BookResume({ book }) {
  return (
    <article className="catalog-book card">
      <div className="catalog-book__cover" aria-hidden="true">
        <BookOpen size={30} strokeWidth={1.5} />
      </div>
      <div className="catalog-book__meta">
        <span className="badge badge--neutral">{book.category}</span>
        <span
          className={`badge ${
            book.stock > 0 ? "badge--success" : "badge--error"
          }`}
        >
          {book.stock > 0 ? "Disponible" : "Agotado"}
        </span>
      </div>
      <div className="catalog-book__details">
        <h2 className="text-title-lg">
          <Link to={`/books/${book.id}`}>{book.title}</Link>
        </h2>
        <p className="text-body-md text-muted">{book.author}</p>
        <p
          className="catalog-book__rating"
          aria-label={`Valoración: ${book.rating} de 5`}
        >
          <span aria-hidden="true">★</span> {book.rating.toFixed(1)}
        </p>
      </div>
      <footer className="catalog-book__footer">
        <strong>{formatPrice(book.price)}</strong>
        <Link className="link link--sm" to={`/books/${book.id}`}>
          Ver libro
        </Link>
      </footer>
    </article>
  );
}
