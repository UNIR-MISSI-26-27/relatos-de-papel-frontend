export default function Input({ label, id, className = "", ...props }) {
  return (
    <label htmlFor={id} className={className}>
      {label && <span>{label}</span>}
      <input id={id} className="input" {...props} />
    </label>
  );
}
