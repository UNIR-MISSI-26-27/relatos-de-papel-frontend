import { useId } from "react";

export default function Input({
  label,
  id,
  error = "",
  hint = "",
  labelAction = null,
  startAdornment = null,
  endAdornment = null,
  className = "",
  inputClassName = "",
  ...props
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = error ? `${inputId}-error` : undefined;
  const hintId = !error && hint ? `${inputId}-hint` : undefined;
  const describedBy = errorId ?? hintId;

  const inputClasses = [
    "input",
    error ? "input--error" : "",
    startAdornment ? "input--with-start" : "",
    endAdornment ? "input--with-end" : "",
    inputClassName,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`field ${className}`.trim()}>
      {(label || labelAction) && (
        <div className="field__label-row">
          {label && (
            <label htmlFor={inputId} className="field__label">
              {label}
            </label>
          )}
          {labelAction}
        </div>
      )}

      <div className="field__control">
        {startAdornment && (
          <span
            className="field__adornment field__adornment--start"
            aria-hidden="true"
          >
            {startAdornment}
          </span>
        )}
        <input
          id={inputId}
          className={inputClasses}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          {...props}
        />
        {endAdornment && (
          <span className="field__adornment field__adornment--end">
            {endAdornment}
          </span>
        )}
      </div>

      {error && (
        <p id={errorId} className="field__error" role="alert">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}
    </div>
  );
}
