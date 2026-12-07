/*
 * Лабораторна робота №9
 * Ініціалізація змінних. Робота з JavaScript в консолі браузера
 * Результати виконання записані в коментарях.
 * Рядки, що викидають помилку, обгорнуті в try...catch,
 * щоб скрипт виконувався далі.
 */

// ===================== Завдання 1 =====================
console.log("--- Завдання 1 ---");

console.log(a); // undefined — var піднімається (hoisting) і ініціалізується значенням undefined
var a = 10;

try {
  console.log(b); // ReferenceError: Cannot access 'b' before initialization
} catch (e) {
  console.log(e.name + ": " + e.message);
}
let b = 20; // let піднімається, але до ініціалізації перебуває в "темній зоні" (TDZ)

try {
  console.log(c); // ReferenceError: Cannot access 'c' before initialization
} catch (e) {
  console.log(e.name + ": " + e.message);
}
const c = 30; // const поводиться так само, як let

// ===================== Завдання 2 =====================
console.log("--- Завдання 2 ---");

function testScope() {
  if (true) {
    var x = 5;    // функціональна область видимості — доступна в усій функції
    let y = 10;   // блокова область видимості — лише всередині if
    const z = 15; // блокова область видимості — лише всередині if
  }
  console.log(x); // 5
  try {
    console.log(y); // ReferenceError: y is not defined
  } catch (e) {
    console.log(e.name + ": " + e.message);
  }
  try {
    console.log(z); // ReferenceError: z is not defined
  } catch (e) {
    console.log(e.name + ": " + e.message);
  }
}
testScope();

// ===================== Завдання 3 =====================
console.log("--- Завдання 3 ---");

console.log(5 + "5");       // "55"  — число 5 перетворюється на рядок, відбувається конкатенація
console.log("5" - 2);       // 3     — оператор "-" працює лише з числами, "5" → 5
console.log(true + false);  // 1     — true → 1, false → 0
console.log(null + 1);      // 1     — null → 0
console.log(undefined + 1); // NaN   — undefined → NaN
console.log(0 == false);    // true  — нестроге порівняння: false → 0, 0 == 0
console.log(0 === false);   // false — строге порівняння: різні типи (number і boolean)

// ===================== Завдання 4 =====================
console.log("--- Завдання 4 ---");

const person = {
  name: "John",
  age: 30
};

person.age = 31;           // спрацює — const забороняє лише перепризначення змінної,
person.city = "New York";  // а вміст об'єкта змінювати можна
console.log(person);       // { name: "John", age: 31, city: "New York" }

try {
  person = { name: "Alice", age: 25 }; // НЕ спрацює
} catch (e) {
  console.log(e.name + ": " + e.message); // TypeError: Assignment to constant variable.
}

// Робимо об'єкт незмінним за допомогою Object.freeze()
const frozenPerson = Object.freeze({
  name: "John",
  age: 30
});

frozenPerson.age = 31;          // ігнорується (у strict mode — TypeError)
frozenPerson.city = "New York"; // ігнорується — нові властивості додати не можна
delete frozenPerson.name;       // ігнорується — видалити властивість не можна
console.log(frozenPerson);                 // { name: "John", age: 30 }
console.log(Object.isFrozen(frozenPerson)); // true

// ===================== Завдання 5 =====================
console.log("--- Завдання 5 ---");

function checkType(value) {
  return typeof value;
}

console.log(checkType(10));          // "number"
console.log(checkType("Hello"));     // "string"
console.log(checkType(null));        // "object" (особливість JavaScript)
console.log(checkType(undefined));   // "undefined"
console.log(checkType(true));        // "boolean"
console.log(checkType(10n));         // "bigint"
console.log(checkType(Symbol("id"))); // "symbol"
console.log(checkType([1, 2, 3]));   // "object"
console.log(checkType(function () {})); // "function"
