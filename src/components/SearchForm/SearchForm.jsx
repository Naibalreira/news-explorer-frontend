import { useState } from "react";
import "./SearchForm.css";

function SearchForm({ onSearch, initialKeyword, isLoading }) {
  const [keyword, setKeyword] = useState(initialKeyword);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const value = keyword.trim();

    if (!value) {
      setError("Por favor, insira uma palavra-chave");
      return;
    }

    setError("");
    onSearch(value);
  }

  function handleChange(event) {
    setKeyword(event.target.value);
    if (error) {
      setError("");
    }
  }

  return (
    <section className="search">
      <h1 className="search__title">O que está acontecendo no mundo?</h1>
      <p className="search__subtitle">
        Encontre as últimas notícias sobre qualquer tema e salve elas em sua
        conta pessoal.
      </p>
      <form className="search__form" onSubmit={handleSubmit} noValidate>
        <input
          className="search__input"
          type="text"
          name="keyword"
          placeholder="Inserir tema"
          aria-label="Tema da busca"
          value={keyword}
          onChange={handleChange}
          disabled={isLoading}
        />
        <button className="search__button" type="submit" disabled={isLoading}>
          Procurar
        </button>
      </form>
      <span className="search__error" role="alert">
        {error}
      </span>
    </section>
  );
}

export default SearchForm;
