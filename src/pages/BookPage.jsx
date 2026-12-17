import { Link, useParams } from "react-router-dom";
import BookDetail from "../components/book/BookDetail.jsx";
import { books } from "../data/books.js";

export default function BookPage() {
  const { id } = useParams();
  const book = books.find((item) => String(item.id) === id);

  if (!book)
    return (
      <section className="placeholder">
        <h1>Libro no encontrado</h1>
        <Link to="/books">Volver al catálogo</Link>
      </section>
    );

  return <BookDetail book={book} />;
}
