import { useEffect } from "react";
import PopupWithForm from "../PopupWithForm/PopupWithForm.jsx";
import FormField from "../FormField/FormField.jsx";
import useFormWithValidation from "../../hooks/useFormWithValidation.js";

function LoginModal({ isOpen, onClose, onSubmit, onSwitch, isSubmitting, serverError }) {
  const { values, errors, isValid, handleChange, resetForm } =
    useFormWithValidation({ email: "", password: "" });

  useEffect(() => {
    if (isOpen) {
      resetForm({ email: "", password: "" });
    }
  }, [isOpen, resetForm]);

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({ email: values.email, password: values.password });
  }

  return (
    <PopupWithForm
      name="signin"
      title="Entrar"
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      buttonText="Entrar"
      isValid={isValid}
      isSubmitting={isSubmitting}
      serverError={serverError}
      footer={
        <>
          ou{" "}
          <button type="button" className="popup__switch" onClick={onSwitch}>
            Inscreva-se
          </button>
        </>
      }
    >
      <FormField
        id="signin-email"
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
        id="signin-password"
        label="Senha"
        type="password"
        name="password"
        placeholder="Insira a senha"
        autoComplete="current-password"
        required
        minLength={8}
        maxLength={30}
        value={values.password || ""}
        error={errors.password}
        onChange={handleChange}
      />
    </PopupWithForm>
  );
}

export default LoginModal;
