import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <section className="placeholder">
      <p>Bienvenido a</p>
      <h1>Relatos de Papel</h1>
      <p>Una librería para descubrir nuevas historias.</p>
      <p>
        <Link className="button" to="/books">
          Explorar catálogo
        </Link>
      </p>
    </section>
  );
}
