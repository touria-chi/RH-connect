export default function Input({
  label,
  type = 'text',
  value,
  onChange,
  error,
  required = false,
  placeholder = '',
}) {
  return (
    <div className="form-field">
      {label && <label>{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className={error ? 'input-error' : ''}
      />
      {error && <span className="error-message">{error}</span>}
    </div>
  );
}