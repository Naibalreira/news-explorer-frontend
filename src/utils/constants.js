// Chave da News API (https://newsapi.org)
export const NEWS_API_KEY = "77c055a3d1204cebbf1b3fc54eac4567";

// Em desenvolvimento a News API aceita chamadas diretas do localhost.
// No site publicado, as chamadas passam pelo servidor proxy do TripleTen.
export const NEWS_API_BASE_URL = import.meta.env.PROD
  ? "https://news-api-proxy.up.railway.app/news/v2"
  : "https://newsapi.org/v2";

// API própria (back-end do projeto). No computador, roda na porta 3001.
export const MAIN_API_URL = import.meta.env.PROD
  ? "https://news-explorer-api-nai.onrender.com"
  : "http://localhost:3001";

export const NEWS_PAGE_SIZE = 100;
export const SEARCH_PERIOD_DAYS = 7;
export const CARDS_PER_PAGE = 3;

export const SEARCH_ERROR_MESSAGE =
  "Desculpe, algo deu errado durante a solicitação. Pode haver um problema de conexão ou o servidor pode estar inativo. Por favor, tente novamente mais tarde.";

export const STORAGE_KEYS = {
  SEARCH: "news-explorer:last-search",
  TOKEN: "news-explorer:token",
};

export const GITHUB_URL = "https://github.com/Naibalreira";
export const LINKEDIN_URL = "https://www.linkedin.com/in/naiara-soares-60a165330/";
export const TRIPLETEN_URL = "https://tripleten.com/";
