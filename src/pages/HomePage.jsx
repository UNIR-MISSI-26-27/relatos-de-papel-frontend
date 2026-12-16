import { useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import Button from "../components/common/Button.jsx";
import SearchBar from "../components/common/SearchBar.jsx";
import BookResume from "../components/book/BookResume.jsx";
import { books } from "../data/books.js";

const BOOKS_PER_PAGE = 12;

const normalize = (value) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es");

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
  const [currentPage, setCurrentPage] = useState(1);
  const booksGridRef = useRef(null);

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
      const matchesSearch = !query || normalize(book.title).includes(query);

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

  const pageCount = Math.ceil(filteredBooks.length / BOOKS_PER_PAGE);
  const pageNumbers =
    pageCount <= 7
      ? Array.from({ length: pageCount }, (_, index) => index + 1)
      : currentPage <= 4
        ? [
            ...Array.from({ length: 6 }, (_, index) => index + 1),
            "...",
            pageCount,
          ]
        : currentPage >= pageCount - 3
          ? [
              1,
              "...",
              ...Array.from({ length: 6 }, (_, index) => pageCount - 5 + index),
            ]
          : [
              1,
              "...",
              ...Array.from(
                { length: 5 },
                (_, index) => currentPage - 2 + index,
              ),
              "...",
              pageCount,
            ];
  const visibleBooks = filteredBooks.slice(
    (currentPage - 1) * BOOKS_PER_PAGE,
    currentPage * BOOKS_PER_PAGE,
  );

  const navigateToPage = (page) => {
    setCurrentPage(page);

    const booksGrid = booksGridRef.current;
    if (!booksGrid) return;

    const headerHeight =
      document.querySelector(".site-header")?.getBoundingClientRect().height ??
      0;
    const top =
      booksGrid.getBoundingClientRect().top + window.scrollY - headerHeight;

    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  const updateFilter = (setter, value) => {
    setCurrentPage(1);
    setter(value);
  };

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
    setCurrentPage(1);
  };

  const submitSearch = (event) => {
    event.preventDefault();
    setAppliedSearch(search.trim());
    setCurrentPage(1);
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
          placeholder="Buscar por título..."
          ariaLabel="Buscar libros por título"
        />
        <Button type="submit" className="catalog__search-button">
          <Search size={18} aria-hidden="true" />
          Buscar
        </Button>
      </form>

      <div className="catalog__layout">
        <aside
          className="catalog__filters surface"
          aria-label="Filtros de búsqueda"
        >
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
              onChange={(event) =>
                updateFilter(setCategory, event.target.value)
              }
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
              onChange={(event) => updateFilter(setAuthor, event.target.value)}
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
                onChange={(event) =>
                  updateFilter(setMinPrice, event.target.value)
                }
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
                onChange={(event) =>
                  updateFilter(setMaxPrice, event.target.value)
                }
              />
            </div>
          </fieldset>

          <div className="catalog__check-filters">
            <label>
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(event) =>
                  updateFilter(setOnlyInStock, event.target.checked)
                }
              />
              Solo disponibles
            </label>
            <label>
              <input
                type="checkbox"
                checked={highRated}
                onChange={(event) =>
                  updateFilter(setHighRated, event.target.checked)
                }
              />
              Valoración de 4 o más
            </label>
          </div>
        </aside>

        <section className="catalog__results" aria-label="Resultados de libros">
          <div className="catalog__results-header">
            <p className="text-body-md" aria-live="polite">
              {filteredBooks.length}{" "}
              {filteredBooks.length === 1
                ? "libro encontrado"
                : "libros encontrados"}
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
                onChange={(event) =>
                  updateFilter(setSortBy, event.target.value)
                }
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
            <>
              <div className="catalog__grid" ref={booksGridRef}>
                {visibleBooks.map((book) => (
                  <BookResume book={book} key={book.id} />
                ))}
              </div>
              {pageCount > 1 && (
                <nav
                  className="catalog__pagination"
                  aria-label="Paginación del catálogo"
                >
                  <div className="catalog__pagination-controls">
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={currentPage === 1}
                      onClick={() => navigateToPage(currentPage - 1)}
                    >
                      Anterior
                    </Button>
                    <div className="catalog__pagination-pages">
                      {pageNumbers.map((page, index) =>
                        page === "..." ? (
                          <span
                            key={`ellipsis-${index}`}
                            className="catalog__pagination-ellipsis"
                            aria-hidden="true"
                          >
                            ...
                          </span>
                        ) : (
                          <Button
                            key={page}
                            variant="secondary"
                            size="sm"
                            className={
                              page === currentPage
                                ? "catalog__page-button--active"
                                : ""
                            }
                            aria-label={`Página ${page}`}
                            aria-current={
                              page === currentPage ? "page" : undefined
                            }
                            onClick={() => navigateToPage(page)}
                          >
                            {page}
                          </Button>
                        ),
                      )}
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={currentPage === pageCount}
                      onClick={() => navigateToPage(currentPage + 1)}
                    >
                      Siguiente
                    </Button>
                  </div>
                  <span
                    className="catalog__pagination-status"
                    aria-live="polite"
                  >
                    Página {currentPage} de {pageCount}
                  </span>
                </nav>
              )}
            </>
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
