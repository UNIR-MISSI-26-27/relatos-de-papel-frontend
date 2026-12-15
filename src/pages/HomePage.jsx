import { Link } from "react-router-dom";
import { books } from "../data/books.js";

export default function HomePage() {
  return (
    <section className="placeholder">
      <h1>Cat&aacute;logo</h1>
      <p>Libros de ejemplo para validar la infraestructura.</p>
      <div className="book-list">
        {books.map((book) => (
          <article key={book.id}>
            <h2>
              <Link to={`/books/${book.id}`}>{book.title}</Link>
            </h2>
            <p>
              {book.author} &#183; {book.category}
            </p>
            <p>{book.price.toFixed(2)} &#8364;</p>
          </article>
        ))}
      </div>
    </section>
  );
}
