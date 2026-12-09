// Вывод результата: сколько элементов и первые несколько, чтобы не заливать консоль сотнями строк
function printResult(title, items, count = 3) {
  console.log(`\n=== ${title}: ${items.length} шт., первые ${count} ===`);
  console.log(items.slice(0, count));
}

module.exports = { printResult };
