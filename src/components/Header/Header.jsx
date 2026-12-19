import { Link } from "react-router-dom";
import "./Header.css";
import Navigation from "../Navigation/Navigation.jsx";

function Header({ isLoggedIn, onSignInClick, onLogout, isModalOpen, theme = "dark" }) {
  return (
    <header className={`header header_theme_${theme}`}>
      <div className="header__container">
        <Link to="/" className="header__logo">
          NewsExplorer
        </Link>
        <Navigation
          isLoggedIn={isLoggedIn}
          onSignInClick={onSignInClick}
          onLogout={onLogout}
          isModalOpen={isModalOpen}
          theme={theme}
        />
      </div>
    </header>
  );
}

export default Header;
