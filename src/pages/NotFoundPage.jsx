import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="placeholder">
      <h1>Página no encontrada</h1>
      <p>La dirección solicitada no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </section>
  );
}
