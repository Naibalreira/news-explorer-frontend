import "./SavedNews.css";
import SavedNewsHeader from "../SavedNewsHeader/SavedNewsHeader.jsx";
import NewsCardList from "../NewsCardList/NewsCardList.jsx";

function SavedNews({ articles, onDelete }) {
  return (
    <main className="saved-news">
      <SavedNewsHeader articles={articles} />
      {articles.length > 0 && (
        <section className="saved-news__results">
          <NewsCardList
            articles={articles}
            variant="saved"
            onDelete={onDelete}
          />
        </section>
      )}
    </main>
  );
}

export default SavedNews;
