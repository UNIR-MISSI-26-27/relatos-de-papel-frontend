export default function Badge({
  children,
  variant = "neutral",
  className = "",
  ...props
}) {
  return (
    <span className={`badge badge--${variant} ${className}`.trim()} {...props}>
      {children}
    </span>
  );
}
