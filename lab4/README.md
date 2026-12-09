# L3_AJS — асинхронный JavaScript

ЛР4: запросы к [JSONPlaceholder](https://jsonplaceholder.typicode.com) тремя способами: на коллбэках, промисах и async/await. Каждая логика вынесена в отдельную функцию. Нужен Node.js 18+ (встроенный `fetch`), зависимостей нет.

## Запуск

| Команда | Что делает |
|---------|------------|
| `npm start` | Все три способа по очереди |
| `npm run callbacks` | Только коллбэки |
| `npm run promises` | Только промисы |
| `npm run async` | Только async/await |
| `npm run event-loop` | Пример порядка выполнения в Event Loop |

## Задания

| Способ | Ресурс | Что делаем | Функция | Файл |
|--------|--------|------------|---------|------|
| Коллбэки | `/posts` | Сортировка по убыванию длины `title` | `getSortedPosts` | src/callbacks.js |
| Коллбэки | `/comments` | Сортировка по имени автора (`name`) | `getSortedComments` | src/callbacks.js |
| Промисы | `/users` | Оставить только `id`, `name`, `username`, `email`, `phone` | `getShortUsers` | src/promises.js |
| Промисы | `/todos` | Оставить только задачи с falsy `completed` | `getIncompleteTodos` | src/promises.js |
| async/await | все четыре | То же самое | `getSortedPostsAsync`, `getSortedCommentsAsync`, `getShortUsersAsync`, `getIncompleteTodosAsync` | src/async-await.js |

## Структура

```
src/
  config.js       базовый URL API
  transforms.js   сортировки и фильтры (чистые функции, общие для всех способов)
  callbacks.js    a) https.get + error-first callback
  promises.js     b) fetch + .then/.catch
  async-await.js  c) fetch + async/await, запросы параллельно через Promise.all
  print.js        вывод результата в консоль
  index.js        запуск всех способов
docs/
  event-loop.md          теория по Event Loop
  event-loop-example.js  пример с порядком вывода
```

## Обработка ошибок

Во всех трёх способах ответ с ошибочным статусом (например, 404) превращается в ошибку: в коллбэках она приходит первым аргументом `callback(err)`, в промисах уходит в `.catch`, в async/await перехватывается через `try/catch` или `.catch` у вызова.

## Event Loop

Теория и разбор примера: [docs/event-loop.md](docs/event-loop.md).
