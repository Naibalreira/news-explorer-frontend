import { Link } from "react-router-dom";
import "./Footer.css";
import githubIcon from "../../images/github.svg";
import linkedinIcon from "../../images/linkedin.svg";
import {
  GITHUB_URL,
  LINKEDIN_URL,
  TRIPLETEN_URL,
} from "../../utils/constants.js";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer__copyright">
        © {year} Supersite, desenvolvido pela News API
      </p>
      <nav className="footer__nav" aria-label="Links do rodapé">
        <ul className="footer__links">
          <li>
            <Link className="footer__link" to="/">
              Início
            </Link>
          </li>
          <li>
            <a
              className="footer__link"
              href={TRIPLETEN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              TripleTen
            </a>
          </li>
        </ul>
        <ul className="footer__socials">
          <li>
            <a
              className="footer__social"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img className="footer__icon" src={githubIcon} alt="GitHub" />
            </a>
          </li>
          <li>
            <a
              className="footer__social"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img className="footer__icon" src={linkedinIcon} alt="LinkedIn" />
            </a>
          </li>
        </ul>
      </nav>
    </footer>
  );
}

export default Footer;
