import Loader from "./Loader.jsx";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  ...props
}) {
  const classes = [
    "button",
    `button--${variant}`,
    size !== "md" ? `button--${size}` : "",
    fullWidth ? "button--full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Loader size="sm" label="Procesando…" />}
      {children}
    </button>
  );
}
