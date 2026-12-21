// Campo de formulário com rótulo e mensagem de erro
function FormField({ id, label, error, ...inputProps }) {
  return (
    <label className="popup__field" htmlFor={id}>
      <span className="popup__label">{label}</span>
      <input
        id={id}
        className={`popup__input ${error ? "popup__input_type_error" : ""}`}
        {...inputProps}
      />
      <span className="popup__error" role="alert">
        {error}
      </span>
    </label>
  );
}

export default FormField;
