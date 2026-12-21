import { MAIN_API_URL } from "./constants.js";

/*
  Solicitações para o back-end do News Explorer.
  As rotas protegidas enviam o JWT no cabeçalho Authorization.
*/

const GENERIC_ERROR = "Algo deu errado. Tente novamente em instantes.";

// Em caso de erro, devolve a mensagem que o servidor mandou
function checkResponse(res) {
  return res
    .json()
    .catch(() => ({}))
    .then((data) => {
      if (res.ok) {
        return data;
      }
      return Promise.reject(new Error(data.message || GENERIC_ERROR));
    });
}

function request(path, { method = "GET", token, body } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return fetch(`${MAIN_API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })
    .catch(() =>
      Promise.reject(
        new Error("Não foi possível conectar ao servidor. Verifique sua conexão.")
      )
    )
    .then(checkResponse);
}

export function register({ email, password, name }) {
  return request("/signup", { method: "POST", body: { email, password, name } });
}

export function authorize({ email, password }) {
  return request("/signin", { method: "POST", body: { email, password } });
}

export function getUserInfo(token) {
  return request("/users/me", { token });
}

export function getSavedArticles(token) {
  return request("/articles", { token });
}

// Converte um artigo da News API para o formato que a nossa API guarda
function toSavedArticle(article, keyword) {
  const fallbackImage = `${window.location.origin}${import.meta.env.BASE_URL}no-image.svg`;

  return {
    keyword,
    title: article.title,
    text: article.description || article.title,
    date: article.publishedAt,
    source: article.source?.name || "Fonte desconhecida",
    link: article.url,
    image: article.urlToImage || fallbackImage,
  };
}

export function saveArticle(article, keyword, token) {
  return request("/articles", {
    method: "POST",
    token,
    body: toSavedArticle(article, keyword),
  });
}

export function deleteArticle(articleId, token) {
  return request(`/articles/${articleId}`, { method: "DELETE", token });
}
