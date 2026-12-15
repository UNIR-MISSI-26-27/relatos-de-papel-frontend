export default function Loader({
  label = "Cargando…",
  size = "md",
  className = "",
}) {
  const sizeClass = size !== "md" ? `loader--${size}` : "";
  return (
    <span
      className={`loader ${sizeClass} ${className}`.trim()}
      role="status"
      aria-label={label}
    />
  );
}
