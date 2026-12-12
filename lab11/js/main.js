/*
 * Лабораторна робота №11
 * Робота з функціями та функціональними виразами у JavaScript
 * Варіант 1 (номер у списку 3 — непарний)
 * Результати виконання записані в коментарях.
 */

// ===================== Завдання 1 =====================
// Іменована функція (Function Declaration): сума чисел від 1 до n
console.log("--- Завдання 1 ---");

function calculateSum(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

console.log("calculateSum(5) =", calculateSum(5));     // 15
console.log("calculateSum(10) =", calculateSum(10));   // 55
console.log("calculateSum(100) =", calculateSum(100)); // 5050

// ===================== Завдання 2 =====================
// Функціональний вираз (Function Expression): добуток двох чисел
console.log("--- Завдання 2 ---");

const multiply = function (a, b) {
  return a * b;
};

console.log("multiply(3, 4) =", multiply(3, 4));     // 12
console.log("multiply(-2, 7) =", multiply(-2, 7));   // -14
console.log("multiply(2.5, 4) =", multiply(2.5, 4)); // 10

// ===================== Завдання 3 =====================
// Стрілкова функція (Arrow Function): піднесення a до степеня b
console.log("--- Завдання 3 ---");

const power = (a, b) => a ** b;

console.log("power(2, 10) =", power(2, 10)); // 1024
console.log("power(5, 3) =", power(5, 3));   // 125
console.log("power(2, -2) =", power(2, -2)); // 0.25

// ===================== Завдання 4 =====================
// Рекурсивна функція: H(n) = 1 + 1/2 + 1/3 + ... + 1/n
console.log("--- Завдання 4 ---");

function harmonicSeries(n) {
  if (n < 1) return 0;     // захист від некоректного n
  if (n === 1) return 1;   // базовий випадок
  return 1 / n + harmonicSeries(n - 1); // рекурсивний виклик
}

console.log("harmonicSeries(1) =", harmonicSeries(1));            // 1
console.log("harmonicSeries(4) =", harmonicSeries(4).toFixed(6)); // 2.083333
console.log("harmonicSeries(10) =", harmonicSeries(10).toFixed(6)); // 2.928968

// ===================== Завдання 5 =====================
// Функція-замикання: створює множник для переданого числа
console.log("--- Завдання 5 ---");

function createMultiplier(multiplier) {
  // внутрішня функція "запам'ятовує" значення multiplier
  return function (number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);
const timesTen = createMultiplier(10);

console.log("double(7) =", double(7));       // 14
console.log("triple(7) =", triple(7));       // 21
console.log("timesTen(7) =", timesTen(7));   // 70

// ===================== Завдання 6* =====================
// Функція вищого порядку: застосовує колбек до всіх елементів Set
console.log("--- Завдання 6* ---");

function processSet(set, callback) {
  const result = new Set();
  for (const item of set) {
    result.add(callback(item));
  }
  return result;
}

const numbers = new Set([1, 2, 3, 4, 5]);
console.log("Початкова множина:", [...numbers]);                         // [1, 2, 3, 4, 5]
console.log("Квадрати:", [...processSet(numbers, x => x * x)]);          // [1, 4, 9, 16, 25]
console.log("Множення на 3 (замикання):", [...processSet(numbers, triple)]); // [3, 6, 9, 12, 15]

const words = new Set(["js", "html", "css"]);
console.log("Великі літери:", [...processSet(words, w => w.toUpperCase())]); // ["JS", "HTML", "CSS"]
