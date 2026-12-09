// c) Все операции из пунктов a и b, но через async/await
const { BASE_URL } = require('./config');
const {
  sortPostsByTitleLength,
  sortCommentsByName,
  pickUserFields,
  filterIncompleteTodos,
} = require('./transforms');
const { printResult } = require('./print');

// GET-запрос, возвращает распарсенный JSON
async function request(path) {
  const res = await fetch(BASE_URL + path);
  if (!res.ok) throw new Error(`GET ${path}: статус ${res.status}`);
  return res.json();
}

// /posts — по убыванию длины title
async function getSortedPostsAsync() {
  const posts = await request('/posts');
  return sortPostsByTitleLength(posts);
}

// /comments — по имени автора
async function getSortedCommentsAsync() {
  const comments = await request('/comments');
  return sortCommentsByName(comments);
}

// /users — только id, name, username, email, phone
async function getShortUsersAsync() {
  const users = await request('/users');
  return pickUserFields(users);
}

// /todos — только невыполненные
async function getIncompleteTodosAsync() {
  const todos = await request('/todos');
  return filterIncompleteTodos(todos);
}

// Запуск: запросы независимы, поэтому идут параллельно через Promise.all
async function runAsyncAwait() {
  const [posts, comments, users, todos] = await Promise.all([
    getSortedPostsAsync(),
    getSortedCommentsAsync(),
    getShortUsersAsync(),
    getIncompleteTodosAsync(),
  ]);

  printResult('[async/await] /posts по убыванию длины title', posts);
  printResult('[async/await] /comments по имени автора', comments);
  printResult('[async/await] /users (id, name, username, email, phone)', users);
  printResult('[async/await] /todos с completed: false', todos);
}

module.exports = {
  request,
  getSortedPostsAsync,
  getSortedCommentsAsync,
  getShortUsersAsync,
  getIncompleteTodosAsync,
  runAsyncAwait,
};

if (require.main === module) {
  runAsyncAwait().catch((err) => console.error('Ошибка:', err.message));
}
