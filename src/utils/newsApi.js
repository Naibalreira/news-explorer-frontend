import {
  NEWS_API_BASE_URL,
  NEWS_API_KEY,
  NEWS_PAGE_SIZE,
  SEARCH_PERIOD_DAYS,
} from "./constants.js";

// Formata a data no padrão AAAA-MM-DD exigido pela News API
function toIsoDate(date) {
  return date.toISOString().slice(0, 10);
}

function checkResponse(res) {
  if (res.ok) {
    return res.json();
  }
  return Promise.reject(new Error(`Erro ${res.status}`));
}

// Busca as notícias dos últimos 7 dias que contêm a palavra-chave
export function searchNews(keyword) {
  const to = new Date();
  const from = new Date();
  from.setDate(to.getDate() - SEARCH_PERIOD_DAYS);

  const params = new URLSearchParams({
    q: keyword,
    from: toIsoDate(from),
    to: toIsoDate(to),
    pageSize: String(NEWS_PAGE_SIZE),
    apiKey: NEWS_API_KEY,
  });

  return fetch(`${NEWS_API_BASE_URL}/everything?${params}`)
    .then(checkResponse)
    .then((data) => {
      if (data.status !== "ok") {
        return Promise.reject(new Error(data.message));
      }
      // Remove artigos apagados que a News API às vezes devolve
      return data.articles.filter(
        (article) => article.title && article.title !== "[Removed]"
      );
    });
}
