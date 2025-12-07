const fs = require("fs");

// Слияние двух отсортированных массивов — базовый шаг merge sort
function mergeTwoSortedArrays(a, b) {
  const result = [];
  let i = 0,
    j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i]);
      i++;
    } else {
      result.push(b[j]);
      j++;
    }
  }

  // добавляем оставшееся
  return result.concat(a.slice(i)).concat(b.slice(j));
}

// Слияние нескольких отсортированных массивов
function mergeMultipleArrays(arrays) {
  if (arrays.length === 0) return [];
  if (arrays.length === 1) return arrays[0];

  // последовательно сливаем два массива за раз
  let merged = arrays[0];

  for (let i = 1; i < arrays.length; i++) {
    merged = mergeTwoSortedArrays(merged, arrays[i]);
  }

  return merged;
}

// Основная функция
function mergeSortedFiles(inputFiles, outputFile) {
  const arrays = [];

  // Читаем каждый файл → превращаем в массив чисел
  for (const file of inputFiles) {
    const content = fs.readFileSync(file, "utf8").trim();
    const arr = content.split("\n").map(Number);
    arrays.push(arr);
  }

  // Слияние всех массивов
  const result = mergeMultipleArrays(arrays);

  // Запись результата
  fs.writeFileSync(outputFile, result.join("\n"), "utf8");

  console.log("✔ Готово! Результат сохранён в", outputFile);
}

// ===== Запуск =====
const inputFiles = process.argv.slice(2, -1);
const outputFile = process.argv[process.argv.length - 1];

if (inputFiles.length < 2) {
  console.error("Нужно указать минимум 2 входных файла.");
  process.exit(1);
}

mergeSortedFiles(inputFiles, outputFile);
