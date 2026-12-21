import PopupWithForm from "../PopupWithForm/PopupWithForm.jsx";
import "./SuccessModal.css";

function SuccessModal({ isOpen, onClose, onSignInClick }) {
  return (
    <PopupWithForm
      name="success"
      title="Cadastro concluído com sucesso!"
      isOpen={isOpen}
      onClose={onClose}
    >
      <button type="button" className="success__link" onClick={onSignInClick}>
        Entrar
      </button>
    </PopupWithForm>
  );
}

export default SuccessModal;
