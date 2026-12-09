// Запускает все три способа по очереди: коллбэки → промисы → async/await
const { runCallbacks } = require('./callbacks');
const { runPromises } = require('./promises');
const { runAsyncAwait } = require('./async-await');

// Коллбэчную функцию оборачиваем в промис, чтобы дождаться её в общей цепочке
function runCallbacksAsPromise() {
  return new Promise((resolve, reject) => {
    runCallbacks((err) => (err ? reject(err) : resolve()));
  });
}

async function main() {
  await runCallbacksAsPromise();
  await runPromises();
  await runAsyncAwait();
}

main().catch((err) => {
  console.error('Ошибка:', err.message);
  process.exitCode = 1;
});
