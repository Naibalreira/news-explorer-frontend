import { useCallback, useState } from "react";

function getErrorMessage(input) {
  const { validity } = input;

  if (validity.valueMissing) {
    return "Preencha este campo";
  }
  if (validity.typeMismatch && input.type === "email") {
    return "E-mail inválido";
  }
  if (validity.tooShort) {
    return `Mínimo de ${input.minLength} caracteres`;
  }
  if (validity.tooLong) {
    return `Máximo de ${input.maxLength} caracteres`;
  }

  return input.validationMessage;
}

// Guarda os valores do formulário, os erros de cada campo e se tudo é válido
export default function useFormWithValidation(initialValues = {}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);

  function handleChange(event) {
    const input = event.target;
    const { name, value } = input;

    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({
      ...prev,
      [name]: input.validity.valid ? "" : getErrorMessage(input),
    }));
    setIsValid(input.closest("form").checkValidity());
  }

  const resetForm = useCallback(
    (newValues = {}, newErrors = {}, newIsValid = false) => {
      setValues(newValues);
      setErrors(newErrors);
      setIsValid(newIsValid);
    },
    []
  );

  return { values, errors, isValid, handleChange, resetForm };
}
