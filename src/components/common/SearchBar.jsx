import { useId } from "react";
import { Search } from "lucide-react";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Buscar libros por título...",
  ariaLabel = "Buscar libros",
  id,
  name = "search",
  disabled = false,
  className = "",
  ...props
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className={`search-bar ${className}`.trim()}>
      <label htmlFor={inputId} className="sr-only">
        {ariaLabel}
      </label>
      <span className="search-bar__icon" aria-hidden="true">
        <Search size={18} />
      </span>
      <input
        id={inputId}
        name={name}
        type="search"
        className="search-bar__input"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={ariaLabel}
        disabled={disabled}
        {...props}
      />
    </div>
  );
}
