export default function Loader({ label = "Cargando…" }) {
  return <span className="loader" role="status" aria-label={label} />;
}
