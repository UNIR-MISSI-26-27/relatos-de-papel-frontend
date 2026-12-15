import { AlertCircle, CheckCircle2, Info, AlertTriangle } from "lucide-react";

const ICONS = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: AlertCircle,
};

export default function Alert({
  variant = "info",
  title = "",
  children,
  className = "",
  role,
  ...props
}) {
  const Icon = ICONS[variant] ?? Info;
  const resolvedRole =
    role ?? (variant === "error" || variant === "warning" ? "alert" : "status");

  return (
    <div
      role={resolvedRole}
      className={`alert alert--${variant} ${className}`.trim()}
      {...props}
    >
      <Icon size={18} className="alert__icon" aria-hidden="true" />
      <div className="alert__content">
        {title && <p className="alert__title">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}
