import { useCallback, useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "../Header/Header.jsx";
import Hero from "../Hero/Hero.jsx";
import SearchForm from "../SearchForm/SearchForm.jsx";
import Main from "../Main/Main.jsx";
import SavedNews from "../SavedNews/SavedNews.jsx";
import Footer from "../Footer/Footer.jsx";
import LoginModal from "../LoginModal/LoginModal.jsx";
import RegisterModal from "../RegisterModal/RegisterModal.jsx";
import SuccessModal from "../SuccessModal/SuccessModal.jsx";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute.jsx";
import CurrentUserContext from "../../contexts/CurrentUserContext.js";
import { searchNews } from "../../utils/newsApi.js";
import * as mainApi from "../../utils/mainApi.js";
import { readStorage, writeStorage } from "../../utils/storage.js";
import {
  SEARCH_ERROR_MESSAGE,
  STORAGE_KEYS,
} from "../../utils/constants.js";

function App() {
  const [currentUser, setCurrentUser] = useState({});
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isCheckingToken, setIsCheckingToken] = useState(true);
  const [activeModal, setActiveModal] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  // última busca guardada no navegador (palavra-chave + resultados)
  const [search, setSearch] = useState(() =>
    readStorage(STORAGE_KEYS.SEARCH, { keyword: "", articles: [] })
  );
  const [hasSearched, setHasSearched] = useState(
    () => readStorage(STORAGE_KEYS.SEARCH, null) !== null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [savedArticles, setSavedArticles] = useState([]);

  // verifica se já existe um usuário logado ao abrir o aplicativo
  useEffect(() => {
    mainApi
      .getCurrentUser()
      .then((user) => {
        setCurrentUser(user);
        setIsLoggedIn(true);
        return mainApi.getSavedArticles(user._id);
      })
      .then(setSavedArticles)
      .catch(() => {
        setIsLoggedIn(false);
      })
      .finally(() => setIsCheckingToken(false));
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal("");
    setFormError("");
  }, []);

  function openModal(name) {
    setFormError("");
    setActiveModal(name);
  }

  function handleSearch(keyword) {
    setIsLoading(true);
    setHasSearched(true);
    setSearchError("");

    searchNews(keyword)
      .then((articles) => {
        const result = { keyword, articles };
        setSearch(result);
        writeStorage(STORAGE_KEYS.SEARCH, result);
      })
      .catch(() => {
        setSearch({ keyword, articles: [] });
        setSearchError(SEARCH_ERROR_MESSAGE);
      })
      .finally(() => setIsLoading(false));
  }

  function handleRegister(data) {
    setIsSubmitting(true);
    setFormError("");

    mainApi
      .register(data)
      .then(() => setActiveModal("success"))
      .catch((err) => setFormError(err.message))
      .finally(() => setIsSubmitting(false));
  }

  function handleLogin(data) {
    setIsSubmitting(true);
    setFormError("");

    mainApi
      .authorize(data)
      .then(() => mainApi.getCurrentUser())
      .then((user) => {
        setCurrentUser(user);
        setIsLoggedIn(true);
        closeModal();
        return mainApi.getSavedArticles(user._id);
      })
      .then(setSavedArticles)
      .catch((err) => setFormError(err.message))
      .finally(() => setIsSubmitting(false));
  }

  function handleLogout() {
    mainApi.logout();
    setIsLoggedIn(false);
    setCurrentUser({});
    setSavedArticles([]);
  }

  function findSaved(article) {
    return savedArticles.find((saved) => saved.link === article.url);
  }

  function handleSaveToggle(article) {
    const saved = findSaved(article);

    if (saved) {
      handleDelete(saved);
      return;
    }

    mainApi
      .saveArticle(article, search.keyword, currentUser._id)
      .then((newArticle) => setSavedArticles((prev) => [newArticle, ...prev]))
      .catch((err) => console.error(err));
  }

  function handleDelete(savedArticle) {
    mainApi
      .deleteArticle(savedArticle._id)
      .then(() =>
        setSavedArticles((prev) =>
          prev.filter((item) => item._id !== savedArticle._id)
        )
      )
      .catch((err) => console.error(err));
  }

  return (
    <CurrentUserContext.Provider value={currentUser}>
      <div className="page">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero>
                  <Header
                    isLoggedIn={isLoggedIn}
                    onSignInClick={() => openModal("signin")}
                    onLogout={handleLogout}
                    isModalOpen={activeModal !== ""}
                  />
                  <SearchForm
                    onSearch={handleSearch}
                    initialKeyword={search.keyword}
                    isLoading={isLoading}
                  />
                </Hero>
                <Main
                  articles={search.articles}
                  keyword={search.keyword}
                  hasSearched={hasSearched}
                  isLoading={isLoading}
                  error={searchError}
                  isLoggedIn={isLoggedIn}
                  isSaved={(article) => Boolean(findSaved(article))}
                  onSaveToggle={handleSaveToggle}
                />
              </>
            }
          />
          <Route
            path="/saved-news"
            element={
              <ProtectedRoute
                isLoggedIn={isLoggedIn}
                isChecking={isCheckingToken}
                onUnauthorized={() => openModal("signin")}
              >
                <Header
                  isLoggedIn={isLoggedIn}
                  onSignInClick={() => openModal("signin")}
                  onLogout={handleLogout}
                  isModalOpen={activeModal !== ""}
                  theme="light"
                />
                <SavedNews articles={savedArticles} onDelete={handleDelete} />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />

        <LoginModal
          isOpen={activeModal === "signin"}
          onClose={closeModal}
          onSubmit={handleLogin}
          onSwitch={() => openModal("signup")}
          isSubmitting={isSubmitting}
          serverError={formError}
        />
        <RegisterModal
          isOpen={activeModal === "signup"}
          onClose={closeModal}
          onSubmit={handleRegister}
          onSwitch={() => openModal("signin")}
          isSubmitting={isSubmitting}
          serverError={formError}
        />
        <SuccessModal
          isOpen={activeModal === "success"}
          onClose={closeModal}
          onSignInClick={() => openModal("signin")}
        />
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
