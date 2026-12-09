// b) Запросы на промисах: fetch + цепочки .then/.catch
const { BASE_URL } = require('./config');
const { pickUserFields, filterIncompleteTodos } = require('./transforms');
const { printResult } = require('./print');

// GET-запрос, возвращает промис с распарсенным JSON
function requestWithPromise(path) {
  return fetch(BASE_URL + path).then((res) => {
    if (!res.ok) throw new Error(`GET ${path}: статус ${res.status}`);
    return res.json();
  });
}

// /users — оставить только id, name, username, email, phone
function getShortUsers() {
  return requestWithPromise('/users').then(pickUserFields);
}

// /todos — оставить только невыполненные (completed falsy)
function getIncompleteTodos() {
  return requestWithPromise('/todos').then(filterIncompleteTodos);
}

// Запуск: users, затем todos
function runPromises() {
  return getShortUsers()
    .then((users) => {
      printResult('[promises] /users (id, name, username, email, phone)', users);
      return getIncompleteTodos();
    })
    .then((todos) => {
      printResult('[promises] /todos с completed: false', todos);
    });
}

module.exports = { requestWithPromise, getShortUsers, getIncompleteTodos, runPromises };

if (require.main === module) {
  runPromises().catch((err) => console.error('Ошибка:', err.message));
}
