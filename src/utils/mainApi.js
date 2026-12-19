import { STORAGE_KEYS } from "./constants.js";
import { readStorage, writeStorage, removeStorage } from "./storage.js";

/*
  API simulada do próprio aplicativo.
  Nesta fase o projeto é só front-end, então o cadastro, o login e os
  artigos salvos ficam no armazenamento local do navegador. As funções
  devolvem promessas, como uma API de verdade (/signup, /signin, /articles).
*/

const DELAY = 300;

function respond(result) {
  return new Promise((resolve) => setTimeout(() => resolve(result), DELAY));
}

function fail(message) {
  return new Promise((resolve, reject) =>
    setTimeout(() => reject(new Error(message)), DELAY)
  );
}

function getUsers() {
  return readStorage(STORAGE_KEYS.USERS, []);
}

export function register({ email, password, name }) {
  const users = getUsers();

  if (users.some((user) => user.email === email)) {
    return fail("Este e-mail não está disponível");
  }

  const user = { _id: crypto.randomUUID(), email, password, name };
  writeStorage(STORAGE_KEYS.USERS, [...users, user]);
  return respond({ _id: user._id, email, name });
}

export function authorize({ email, password }) {
  const user = getUsers().find(
    (item) => item.email === email && item.password === password
  );

  if (!user) {
    return fail("E-mail ou senha incorretos");
  }

  // o "token" guarda só o id do usuário
  writeStorage(STORAGE_KEYS.TOKEN, user._id);
  return respond({ token: user._id });
}

export function getCurrentUser() {
  const token = readStorage(STORAGE_KEYS.TOKEN, null);
  const user = getUsers().find((item) => item._id === token);

  if (!user) {
    return fail("Usuário não autorizado");
  }

  return respond({ _id: user._id, email: user.email, name: user.name });
}

export function logout() {
  removeStorage(STORAGE_KEYS.TOKEN);
}

function getAllSaved() {
  return readStorage(STORAGE_KEYS.SAVED, []);
}

export function getSavedArticles(userId) {
  return respond(getAllSaved().filter((article) => article.owner === userId));
}

export function saveArticle(article, keyword, userId) {
  const savedArticle = {
    _id: crypto.randomUUID(),
    keyword,
    title: article.title,
    text: article.description || "",
    date: article.publishedAt,
    source: article.source?.name || "",
    link: article.url,
    image: article.urlToImage || "",
    owner: userId,
  };

  writeStorage(STORAGE_KEYS.SAVED, [savedArticle, ...getAllSaved()]);
  return respond(savedArticle);
}

export function deleteArticle(articleId) {
  writeStorage(
    STORAGE_KEYS.SAVED,
    getAllSaved().filter((article) => article._id !== articleId)
  );
  return respond({ _id: articleId });
}
