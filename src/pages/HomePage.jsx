import { useMemo, useState } from "react";
import { BookOpen, Search } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/common/Button.jsx";
import SearchBar from "../components/common/SearchBar.jsx";
import { books } from "../data/books.js";

const normalize = (value) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es");

const formatPrice = (price) =>
  new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(price);

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [category, setCategory] = useState("");
  const [author, setAuthor] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [highRated, setHighRated] = useState(false);
  const [sortBy, setSortBy] = useState("rating");

  const categories = useMemo(
    () =>
      [...new Set(books.map((book) => book.category))].sort((a, b) =>
        a.localeCompare(b, "es"),
      ),
    [],
  );
  const authors = useMemo(
    () =>
      [...new Set(books.map((book) => book.author))].sort((a, b) =>
        a.localeCompare(b, "es"),
      ),
    [],
  );

  const filteredBooks = useMemo(() => {
    const query = normalize(appliedSearch);
    const results = books.filter((book) => {
      const matchesSearch =
        !query ||
        [book.title, book.author, book.category, book.ISBN]
          .filter(Boolean)
          .some((value) => normalize(value).includes(query));

      return (
        matchesSearch &&
        (!category || book.category === category) &&
        (!author || book.author === author) &&
        (minPrice === "" || book.price >= Number(minPrice)) &&
        (maxPrice === "" || book.price <= Number(maxPrice)) &&
        (!onlyInStock || book.stock > 0) &&
        (!highRated || book.rating >= 4)
      );
    });

    return results.sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "title") return a.title.localeCompare(b.title, "es");
      if (sortBy === "newest")
        return (b.release_date ?? "").localeCompare(a.release_date ?? "");
      return b.rating - a.rating;
    });
  }, [
    appliedSearch,
    author,
    category,
    highRated,
    maxPrice,
    minPrice,
    onlyInStock,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearch("");
    setAppliedSearch("");
    setCategory("");
    setAuthor("");
    setMinPrice("");
    setMaxPrice("");
    setOnlyInStock(false);
    setHighRated(false);
    setSortBy("rating");
  };

  const submitSearch = (event) => {
    event.preventDefault();
    setAppliedSearch(search.trim());
  };

  return (
    <section className="catalog">
      <header className="catalog__header">
        <h1 className="text-headline-lg">Catálogo</h1>
        <p className="text-body-md text-muted">
          Encuentra tu próxima lectura entre nuestros libros.
        </p>
      </header>

      <form className="catalog__search" onSubmit={submitSearch} role="search">
        <SearchBar
          className="catalog__search-bar"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar por título, autor, género o ISBN..."
          ariaLabel="Buscar libros"
        />
        <Button type="submit" className="catalog__search-button">
          <Search size={18} aria-hidden="true" />
          Buscar
        </Button>
      </form>

      <div className="catalog__layout">
        <aside className="catalog__filters surface" aria-label="Filtros de búsqueda">
          <div className="catalog__filters-header">
            <h2 className="text-title-lg">Filtros</h2>
            <button
              className="link link--sm"
              type="button"
              onClick={resetFilters}
            >
              Limpiar
            </button>
          </div>

          <label className="field">
            <span className="field__label">Género</span>
            <select
              className="input"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">Todos los géneros</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span className="field__label">Autor</span>
            <select
              className="input"
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
            >
              <option value="">Todos los autores</option>
              {authors.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <fieldset className="catalog__price-filter">
            <legend className="field__label">Precio (€)</legend>
            <div className="catalog__price-inputs">
              <label className="sr-only" htmlFor="catalog-min-price">
                Precio mínimo
              </label>
              <input
                id="catalog-min-price"
                className="input"
                type="number"
                min="0"
                step="0.01"
                placeholder="Mín."
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
              />
              <label className="sr-only" htmlFor="catalog-max-price">
                Precio máximo
              </label>
              <input
                id="catalog-max-price"
                className="input"
                type="number"
                min="0"
                step="0.01"
                placeholder="Máx."
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
              />
            </div>
          </fieldset>

          <div className="catalog__check-filters">
            <label>
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(event) => setOnlyInStock(event.target.checked)}
              />
              Solo disponibles
            </label>
            <label>
              <input
                type="checkbox"
                checked={highRated}
                onChange={(event) => setHighRated(event.target.checked)}
              />
              Valoración de 4 o más
            </label>
          </div>
        </aside>

        <section className="catalog__results" aria-label="Resultados de libros">
          <div className="catalog__results-header">
            <p className="text-body-md" aria-live="polite">
              {filteredBooks.length}{" "}
              {filteredBooks.length === 1 ? "libro encontrado" : "libros encontrados"}
              {appliedSearch && (
                <>
                  {" "}
                  para <strong>“{appliedSearch}”</strong>
                </>
              )}
            </p>
            <label className="catalog__sort">
              <span>Ordenar por</span>
              <select
                className="input"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="rating">Mejor valorados</option>
                <option value="price-asc">Precio: menor a mayor</option>
                <option value="price-desc">Precio: mayor a menor</option>
                <option value="title">Título: A-Z</option>
                <option value="newest">Más recientes</option>
              </select>
            </label>
          </div>

          {filteredBooks.length > 0 ? (
            <div className="catalog__grid">
              {filteredBooks.map((book) => (
                <article className="catalog-book card" key={book.id}>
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
              ))}
            </div>
          ) : (
            <div className="catalog__empty surface" role="status">
              <Search size={28} aria-hidden="true" />
              <h2 className="text-title-lg">No se encontraron libros</h2>
              <p className="text-body-md text-muted">
                Prueba con otro término o modifica los filtros seleccionados.
              </p>
              <Button variant="secondary" onClick={resetFilters}>
                Mostrar todos los libros
              </Button>
            </div>
          )}
        </section>
      </div>
    </section>
  );
}
