// a) Запросы на коллбэках: https.get + error-first callback (err, data)
const https = require('https');
const { BASE_URL } = require('./config');
const { sortPostsByTitleLength, sortCommentsByName } = require('./transforms');
const { printResult } = require('./print');

// GET-запрос: по окончании вызывает callback(err) или callback(null, data)
function requestWithCallback(path, callback) {
  https
    .get(BASE_URL + path, (res) => {
      if (res.statusCode !== 200) {
        res.resume(); // тело не нужно, освобождаем сокет
        callback(new Error(`GET ${path}: статус ${res.statusCode}`));
        return;
      }

      let body = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        let data;
        try {
          data = JSON.parse(body);
        } catch (err) {
          callback(err);
          return;
        }
        callback(null, data);
      });
    })
    .on('error', callback);
}

// /posts — получить и отсортировать по убыванию длины title
function getSortedPosts(callback) {
  requestWithCallback('/posts', (err, posts) => {
    if (err) {
      callback(err);
      return;
    }
    callback(null, sortPostsByTitleLength(posts));
  });
}

// /comments — получить и отсортировать по имени автора
function getSortedComments(callback) {
  requestWithCallback('/comments', (err, comments) => {
    if (err) {
      callback(err);
      return;
    }
    callback(null, sortCommentsByName(comments));
  });
}

// Запуск: сначала posts, в его коллбэке — comments
function runCallbacks(done) {
  getSortedPosts((err, posts) => {
    if (err) {
      done(err);
      return;
    }
    printResult('[callbacks] /posts по убыванию длины title', posts);

    getSortedComments((err, comments) => {
      if (err) {
        done(err);
        return;
      }
      printResult('[callbacks] /comments по имени автора', comments);
      done(null);
    });
  });
}

module.exports = { requestWithCallback, getSortedPosts, getSortedComments, runCallbacks };

if (require.main === module) {
  runCallbacks((err) => {
    if (err) console.error('Ошибка:', err.message);
  });
}
