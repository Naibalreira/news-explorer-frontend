import { useState } from "react";
import "./NewsCard.css";
import formatDate from "../../utils/formatDate.js";
import noImage from "../../images/no-image.svg";

// Os artigos da busca e os salvos têm campos com nomes diferentes
function normalize(article) {
  if (article._id) {
    return {
      title: article.title,
      text: article.text,
      date: article.date,
      source: article.source,
      link: article.link,
      image: article.image,
      keyword: article.keyword,
    };
  }
  return {
    title: article.title,
    text: article.description || "",
    date: article.publishedAt,
    source: article.source?.name || "",
    link: article.url,
    image: article.urlToImage,
    keyword: "",
  };
}

function NewsCard({
  article,
  variant,
  isLoggedIn,
  isSaved,
  onSaveToggle,
  onDelete,
}) {
  const [imageSrc, setImageSrc] = useState(null);
  const card = normalize(article);
  const isSearch = variant === "search";

  function handleAction() {
    if (isSearch) {
      if (isLoggedIn) {
        onSaveToggle(article);
      }
      return;
    }
    onDelete(article);
  }

  let buttonClass = "news-card__button";
  let tooltip = "";
  let buttonLabel = "";

  if (isSearch) {
    buttonClass += isSaved
      ? " news-card__button_type_saved"
      : " news-card__button_type_bookmark";
    tooltip = isLoggedIn ? "" : "Faça o login para salvar os artigos.";
    buttonLabel = isSaved ? "Remover dos salvos" : "Salvar artigo";
  } else {
    buttonClass += " news-card__button_type_delete";
    tooltip = "Remover dos salvos";
    buttonLabel = "Remover dos salvos";
  }

  return (
    <article className="news-card">
      <div className="news-card__image-wrapper">
        <img
          className="news-card__image"
          src={imageSrc || card.image || noImage}
          alt={card.title}
          loading="lazy"
          onError={() => setImageSrc(noImage)}
        />
        {!isSearch && card.keyword && (
          <span className="news-card__keyword">{card.keyword}</span>
        )}
        <div className="news-card__actions">
          {tooltip && <span className="news-card__tooltip">{tooltip}</span>}
          <button
            type="button"
            className={buttonClass}
            aria-label={buttonLabel}
            aria-disabled={isSearch && !isLoggedIn}
            onClick={handleAction}
          />
        </div>
      </div>
      <a
        className="news-card__link"
        href={card.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="news-card__content">
          <time className="news-card__date" dateTime={card.date}>
            {formatDate(card.date)}
          </time>
          <h3 className="news-card__title">{card.title}</h3>
          <p className="news-card__text">{card.text}</p>
          <p className="news-card__source">{card.source}</p>
        </div>
      </a>
    </article>
  );
}

export default NewsCard;
