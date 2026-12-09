// Обработка данных — чистые функции, общие для всех трёх способов запросов.
// Исходный массив не меняется: каждая функция возвращает новый.

// /posts: по убыванию длины title
function sortPostsByTitleLength(posts) {
  return [...posts].sort((a, b) => b.title.length - a.title.length);
}

// /comments: по имени автора (поле name) в алфавитном порядке
function sortCommentsByName(comments) {
  return [...comments].sort((a, b) => a.name.localeCompare(b.name));
}

// /users: оставить только id, name, username, email, phone
function pickUserFields(users) {
  return users.map(({ id, name, username, email, phone }) => ({ id, name, username, email, phone }));
}

// /todos: оставить только задачи, у которых completed — falsy
function filterIncompleteTodos(todos) {
  return todos.filter((todo) => !todo.completed);
}

module.exports = {
  sortPostsByTitleLength,
  sortCommentsByName,
  pickUserFields,
  filterIncompleteTodos,
};
