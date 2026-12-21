import { useEffect } from "react";
import "./PopupWithForm.css";

/*
  Janela modal reutilizável.
  Fecha no botão X, no clique fora da janela (overlay) e na tecla Esc.
*/
function PopupWithForm({
  name,
  title,
  isOpen,
  onClose,
  onSubmit,
  buttonText,
  isValid = true,
  isSubmitting = false,
  serverError = "",
  footer,
  children,
}) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  function handleOverlayClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div
      className={`popup popup_type_${name} ${isOpen ? "popup_opened" : ""}`}
      onMouseDown={handleOverlayClick}
    >
      <div
        className="popup__container"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${name}-title`}
      >
        <button
          type="button"
          className="popup__close"
          aria-label="Fechar"
          onClick={onClose}
        />
        <h2 className="popup__title" id={`${name}-title`}>
          {title}
        </h2>
        {onSubmit ? (
          <form className="popup__form" name={name} onSubmit={onSubmit} noValidate>
            {children}
            <span className="popup__server-error" role="alert">
              {serverError}
            </span>
            <button
              type="submit"
              className="popup__submit"
              disabled={!isValid || isSubmitting}
            >
              {isSubmitting ? "Aguarde..." : buttonText}
            </button>
          </form>
        ) : (
          children
        )}
        {footer && <div className="popup__footer">{footer}</div>}
      </div>
    </div>
  );
}

export default PopupWithForm;
