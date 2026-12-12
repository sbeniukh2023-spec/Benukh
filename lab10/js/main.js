/*
 * Лабораторна робота №10
 * Робота з циклами в JavaScript
 * Варіант 1 (номер у списку 3 → 3 % 2 = 1)
 */

const output = document.getElementById("output");

// Виводить рядок у консоль і на сторінку
function print(text) {
  console.log(text);
  output.textContent += text + "\n";
}

// Запитує у користувача ціле число >= min; повертає null, якщо натиснуто "Скасувати"
function askNumber(message, min) {
  while (true) {
    const input = prompt(message);
    if (input === null) return null;
    const n = Number(input);
    if (Number.isInteger(n) && n >= min) return n;
    alert("Введіть ціле число, не менше за " + min + "!");
  }
}

// ===================== Завдання 1 =====================
// Ромб із цифр заданого розміру n
function task1() {
  const n = askNumber("Завдання 1. Введіть розмір ромба n (від 1 до 9):", 1);
  if (n === null) return;
  if (n > 9) {
    alert("Для ромба з цифр n має бути не більше 9!");
    return;
  }

  print("--- Завдання 1: ромб із цифр, n = " + n + " ---");

  // i — номер рядка від 1 до n і назад до 1 (2n - 1 рядків)
  for (let row = 1; row <= 2 * n - 1; row++) {
    const i = row <= n ? row : 2 * n - row;
    let line = "";

    // пробіли зліва для вирівнювання по центру
    for (let s = 0; s < n - i; s++) {
      line += " ";
    }
    // цифри за зростанням: 1 2 ... i
    for (let d = 1; d <= i; d++) {
      line += d;
    }
    // цифри за спаданням: i-1 ... 1
    for (let d = i - 1; d >= 1; d--) {
      line += d;
    }
    print(line);
  }
}

// ===================== Завдання 2 =====================
// Числовий ряд S = 1 + 1/2 + 1/3 + ... + 1/n
function task2() {
  const n = askNumber("Завдання 2. Введіть кількість членів ряду n:", 1);
  if (n === null) return;

  print("--- Завдання 2: S = 1 + 1/2 + ... + 1/n, n = " + n + " ---");

  let sum = 0;
  let series = "";
  let i = 1;

  while (i <= n) {
    sum += 1 / i;
    series += (i === 1 ? "1" : " + 1/" + i);
    i++;
  }

  print("Ряд: S = " + series);
  print("Сума ряду: S = " + sum.toFixed(6));
}

// ===================== Завдання 3 =====================
// Гра "Вгадай число" від 1 до 20
function task3() {
  const secret = Math.floor(Math.random() * 20) + 1;
  let attempts = 0;
  let message = "Завдання 3. Я загадав число від 1 до 20. Спробуйте вгадати:";
  let guess;

  print("--- Завдання 3: гра «Вгадай число» ---");

  do {
    const input = prompt(message);
    if (input === null) {
      print("Гру перервано. Загадане число було: " + secret);
      return;
    }

    guess = Number(input);
    if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
      message = "Потрібно ввести ціле число від 1 до 20. Спробуйте ще:";
      continue;
    }

    attempts++;
    if (guess < secret) {
      print("Спроба " + attempts + ": " + guess + " — більше");
      message = guess + " — замало. Загадане число БІЛЬШЕ. Спробуйте ще:";
    } else if (guess > secret) {
      print("Спроба " + attempts + ": " + guess + " — менше");
      message = guess + " — забагато. Загадане число МЕНШЕ. Спробуйте ще:";
    }
  } while (guess !== secret);

  print("Вітаю! Ви вгадали число " + secret + " за " + attempts + " спроб(и).");
  alert("Вітаю! Ви вгадали число " + secret + " за " + attempts + " спроб(и).");
}

// ===================== Обробники кнопок =====================
document.getElementById("task1").addEventListener("click", task1);
document.getElementById("task2").addEventListener("click", task2);
document.getElementById("task3").addEventListener("click", task3);
document.getElementById("clear").addEventListener("click", function () {
  output.textContent = "";
  console.clear();
});
