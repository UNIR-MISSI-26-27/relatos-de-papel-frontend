import { Link } from "react-router-dom";
import { books } from "../data/books.js";
import { useCart } from "../hooks/useCart.js";

export default function HomePage() {
  const { addToCart } = useCart();
  return (
    <section className="placeholder">
      <h1>Catálogo</h1>
      <p>Libros de ejemplo para validar la infraestructura.</p>
      <div className="book-list">
        {books.map((book) => (
          <article key={book.id}>
            <h2>
              <Link to={`/books/${book.id}`}>{book.title}</Link>
            </h2>
            <p>
              {book.author} · {book.category}
            </p>
            <p>{book.price.toFixed(2)} €</p>
            <button type="button" onClick={() => addToCart(book)}>
              Añadir al carrito
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
