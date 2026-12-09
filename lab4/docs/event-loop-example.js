// Порядок выполнения: синхронный код → process.nextTick → микрозадачи (промисы) → макрозадачи
const fs = require('fs');

console.log('1: синхронный код');

setTimeout(() => console.log('6/7: setTimeout 0 (фаза timers)'), 0);
setImmediate(() => console.log('6/7: setImmediate (фаза check)'));

Promise.resolve().then(() => console.log('4: Promise.then (микрозадача)'));
queueMicrotask(() => console.log('5: queueMicrotask (микрозадача)'));
process.nextTick(() => console.log('3: process.nextTick (раньше промисов)'));

console.log('2: синхронный код');

// Из главного модуля порядок setTimeout 0 и setImmediate не гарантирован:
// зависит от того, успел ли истечь таймер (≥1 мс) к старту первой итерации цикла.
// А внутри I/O-коллбэка (фаза poll) следующей идёт фаза check, поэтому setImmediate всегда первый.
fs.readFile(__filename, () => {
  setTimeout(() => console.log('9: I/O → setTimeout 0'), 0);
  setImmediate(() => console.log('8: I/O → setImmediate (всегда раньше таймера)'));
});
