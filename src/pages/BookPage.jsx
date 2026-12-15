import { Link, useParams } from "react-router-dom";
import { books } from "../data/books.js";
import { useCart } from "../hooks/useCart.js";

export default function BookPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const book = books.find((item) => item.id === id);
  if (!book)
    return (
      <section className="placeholder">
        <h1>Libro no encontrado</h1>
        <Link to="/books">Volver al catálogo</Link>
      </section>
    );
  return (
    <article className="placeholder">
      <p>{book.category}</p>
      <h1>{book.title}</h1>
      <p>{book.author}</p>
      <p>{book.description}</p>
      <p>{book.price.toFixed(2)} €</p>
      <button type="button" onClick={() => addToCart(book)}>
        Añadir al carrito
      </button>
    </article>
  );
}
