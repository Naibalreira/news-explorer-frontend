import { useState } from "react";
import "./NewsCardList.css";
import NewsCard from "../NewsCard/NewsCard.jsx";
import { CARDS_PER_PAGE } from "../../utils/constants.js";

function NewsCardList({
  title,
  articles,
  variant = "search",
  isLoggedIn,
  isSaved,
  onSaveToggle,
  onDelete,
}) {
  const [visibleCount, setVisibleCount] = useState(CARDS_PER_PAGE);

  // nos artigos salvos todos aparecem; na busca, 3 por vez
  const isSearch = variant === "search";
  const visibleArticles = isSearch
    ? articles.slice(0, visibleCount)
    : articles;
  const hasMore = isSearch && visibleCount < articles.length;

  return (
    <div className="news-list">
      {title && <h2 className="news-list__title">{title}</h2>}
      <ul className="news-list__cards">
        {visibleArticles.map((article) => (
          <li className="news-list__item" key={article._id || article.url}>
            <NewsCard
              article={article}
              variant={variant}
              isLoggedIn={isLoggedIn}
              isSaved={isSearch ? isSaved(article) : true}
              onSaveToggle={onSaveToggle}
              onDelete={onDelete}
            />
          </li>
        ))}
      </ul>
      {hasMore && (
        <button
          type="button"
          className="news-list__more"
          onClick={() => setVisibleCount((count) => count + CARDS_PER_PAGE)}
        >
          Mostrar mais
        </button>
      )}
    </div>
  );
}

export default NewsCardList;
