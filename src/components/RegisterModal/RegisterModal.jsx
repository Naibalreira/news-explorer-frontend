import { useEffect } from "react";
import PopupWithForm from "../PopupWithForm/PopupWithForm.jsx";
import FormField from "../FormField/FormField.jsx";
import useFormWithValidation from "../../hooks/useFormWithValidation.js";

const INITIAL_VALUES = { email: "", password: "", name: "" };

function RegisterModal({ isOpen, onClose, onSubmit, onSwitch, isSubmitting, serverError }) {
  const { values, errors, isValid, handleChange, resetForm } =
    useFormWithValidation(INITIAL_VALUES);

  useEffect(() => {
    if (isOpen) {
      resetForm(INITIAL_VALUES);
    }
  }, [isOpen, resetForm]);

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      email: values.email,
      password: values.password,
      name: values.name.trim(),
    });
  }

  return (
    <PopupWithForm
      name="signup"
      title="Inscrever-se"
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      buttonText="Inscrever-se"
      isValid={isValid}
      isSubmitting={isSubmitting}
      serverError={serverError}
      footer={
        <>
          ou{" "}
          <button type="button" className="popup__switch" onClick={onSwitch}>
            Entre
          </button>
        </>
      }
    >
      <FormField
        id="signup-email"
        label="E-mail"
        type="email"
        name="email"
        placeholder="Insira e-mail"
        autoComplete="email"
        required
        value={values.email || ""}
        error={errors.email}
        onChange={handleChange}
      />
      <FormField
        id="signup-password"
        label="Senha"
        type="password"
        name="password"
        placeholder="Insira a senha"
        autoComplete="new-password"
        required
        minLength={8}
        maxLength={30}
        value={values.password || ""}
        error={errors.password}
        onChange={handleChange}
      />
      <FormField
        id="signup-name"
        label="Nome de usuário"
        type="text"
        name="name"
        placeholder="Insira seu nome de usuário"
        autoComplete="nickname"
        required
        minLength={2}
        maxLength={30}
        value={values.name || ""}
        error={errors.name}
        onChange={handleChange}
      />
    </PopupWithForm>
  );
}

export default RegisterModal;
