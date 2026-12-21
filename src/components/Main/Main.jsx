import "./Main.css";
import Preloader from "../Preloader/Preloader.jsx";
import NotFound from "../NotFound/NotFound.jsx";
import NewsCardList from "../NewsCardList/NewsCardList.jsx";
import About from "../About/About.jsx";

function Main({
  articles,
  keyword,
  hasSearched,
  isLoading,
  error,
  isLoggedIn,
  isSaved,
  onSaveToggle,
}) {
  function renderResults() {
    if (isLoading) {
      return <Preloader />;
    }
    if (error) {
      return <NotFound title="Algo deu errado" text={error} />;
    }
    if (articles.length === 0) {
      return (
        <NotFound
          title="Nada encontrado"
          text="Desculpe, mas nada corresponde aos seus termos de pesquisa."
        />
      );
    }
    return (
      <NewsCardList
        key={keyword}
        title="Procurar resultados"
        articles={articles}
        isLoggedIn={isLoggedIn}
        isSaved={isSaved}
        onSaveToggle={onSaveToggle}
      />
    );
  }

  return (
    <main className="main">
      {hasSearched && (
        <section className="main__results" aria-live="polite">
          {renderResults()}
        </section>
      )}
      <About />
    </main>
  );
}

export default Main;
