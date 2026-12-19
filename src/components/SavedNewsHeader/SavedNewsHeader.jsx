import { useContext } from "react";
import "./SavedNewsHeader.css";
import CurrentUserContext from "../../contexts/CurrentUserContext.js";

// Palavras-chave ordenadas da mais usada para a menos usada
function getKeywords(articles) {
  const counts = {};
  articles.forEach(({ keyword }) => {
    const key = keyword.charAt(0).toUpperCase() + keyword.slice(1);
    counts[key] = (counts[key] || 0) + 1;
  });
  return Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
}

function getArticlesWord(count) {
  if (count === 1) {
    return "artigo salvo";
  }
  return "artigos salvos";
}

function SavedNewsHeader({ articles }) {
  const currentUser = useContext(CurrentUserContext);
  const keywords = getKeywords(articles);

  let keywordsText = "";
  if (keywords.length <= 3) {
    keywordsText = keywords.join(", ");
  } else {
    keywordsText = `${keywords.slice(0, 2).join(", ")} e ${
      keywords.length - 2
    } outras`;
  }

  return (
    <section className="saved-header">
      <p className="saved-header__label">Artigos salvos</p>
      <h1 className="saved-header__title">
        {currentUser.name}, você tem {articles.length}{" "}
        {getArticlesWord(articles.length)}
      </h1>
      {keywords.length > 0 && (
        <p className="saved-header__keywords">
          Por palavras-chave:{" "}
          <span className="saved-header__keywords-list">{keywordsText}</span>
        </p>
      )}
    </section>
  );
}

export default SavedNewsHeader;
