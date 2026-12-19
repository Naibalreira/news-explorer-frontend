import { useContext, useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./Navigation.css";
import CurrentUserContext from "../../contexts/CurrentUserContext.js";
import logoutWhite from "../../images/logout-white.svg";
import logoutBlack from "../../images/logout-black.svg";

function Navigation({ isLoggedIn, onSignInClick, onLogout, isModalOpen, theme }) {
  const currentUser = useContext(CurrentUserContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // fecha o menu do celular ao trocar de página
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // trava a rolagem da página enquanto o menu do celular está aberto
  useEffect(() => {
    document.body.classList.toggle("page_locked", isMenuOpen);
    return () => document.body.classList.remove("page_locked");
  }, [isMenuOpen]);

  function getLinkClass({ isActive }) {
    return `navigation__link ${isActive ? "navigation__link_active" : ""}`;
  }

  function handleSignIn() {
    setIsMenuOpen(false);
    onSignInClick();
  }

  function handleLogout() {
    setIsMenuOpen(false);
    onLogout();
  }

  const isDark = theme === "dark" || isMenuOpen;

  return (
    <nav
      className={`navigation navigation_theme_${theme} ${
        isMenuOpen ? "navigation_opened" : ""
      } ${isModalOpen ? "navigation_hidden" : ""}`}
      aria-label="Navegação principal"
    >
      <button
        type="button"
        className="navigation__burger"
        aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((open) => !open)}
      />

      <div className="navigation__menu">
        <ul className="navigation__list">
          <li className="navigation__item">
            <NavLink to="/" end className={getLinkClass}>
              Início
            </NavLink>
          </li>
          {isLoggedIn && (
            <li className="navigation__item">
              <NavLink to="/saved-news" className={getLinkClass}>
                Artigos salvos
              </NavLink>
            </li>
          )}
        </ul>

        {isLoggedIn ? (
          <button
            type="button"
            className="navigation__button navigation__button_type_logout"
            onClick={handleLogout}
          >
            <span className="navigation__user">{currentUser.name}</span>
            <img
              className="navigation__logout-icon"
              src={isDark ? logoutWhite : logoutBlack}
              alt="Sair"
            />
          </button>
        ) : (
          <button
            type="button"
            className="navigation__button"
            onClick={handleSignIn}
          >
            Entrar
          </button>
        )}
      </div>
      <div
        className="navigation__overlay"
        onClick={() => setIsMenuOpen(false)}
      />
    </nav>
  );
}

export default Navigation;
