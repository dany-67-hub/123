console.log("Скрипт подключен");

const fullName = "Пазин Даниил"

const group = "ИС-2К-25";

let pagesCount = 5;

const isStudent = true;

console.log("Даниил" + Пазин);

console.log()

const number = 17;

if (number % 2 === 0) {
  console.log(number + ' - чётное');
} else {
  console.log(number + ' - нечётное');
}

if (number > 0) {
  console.log('Положительное');
} else if (number < 0) {
  console.log('Отрицательное');
} else {
  console.log('Ноль');
}

const userNumber = Number(prompt('Введите целое число'));

if (Number.isNaN(userNumber)) {
  console.log('Это не число');
} else if (userNumber % 2 === 0) {
  console.log(userNumber + ' - чётное');
} else {
  console.log(userNumber + ' - нечётное');
}


const score = 78; 
let mark;

if (score >= 90) {
  mark = 5;
} else if (score >= 75) {
  mark = 4;
} else if (score >= 60) {
  mark = 3;
} else {
  mark = 2;
}

console.log(`Баллов: ${score}, оценка: ${mark}`);


const dayNumber = 3;
let dayName;

switch (dayNumber) {
  case 1:
    dayName = 'понедельник';
    break;
  case 2:
    dayName = 'вторник';
    break;
  case 3:
    dayName = 'среда';
    break;
  case 4:
    dayName = 'четверг';
    break;
  case 5:
    dayName = 'пятница';
    break;
  case 6:
    dayName = 'суббота';
    break;
  case 7:
    dayName = 'воскресенье';
    break;
  default:
    dayName = 'такого дня нет';
}

console.log(`День ${dayNumber}: ${dayName}`);

const isWeekend = dayNumber === 6 || dayNumber === 7;
console.log('Выходной:', isWeekend);

for (let i = 1; i <= 10; i++) {
  console.log(`7 * ${i} = ${7 * i}`);
}

const n = 5;
let sum = 0; 
let k = 1; 
while (k <= n) {
  sum = sum + k;
  k = k + 1;
}
console.log(`Сумма чисел от 1 до ${n}: ${sum}`); 

// 23 пара

function greet(name) {
  return `Привет, ${name}!`;
}

console.log(greet('Анна'));
console.log(greet('Пётр'));

function isEven(number) {
  return number % 2 === 0;
}

console.log(isEven(10));
console.log(isEven(7));

const square = (x) => x * x;
const celsiusToFahrenheit = (c) => c * 9 / 5 + 32;
const addNumbers = (a, b) => a + b;

console.log(square(7));
console.log(celsiusToFahrenheit(20));
console.log(addNumbers(2, 3));

const subjects = ['Математика', 'Информатика', 'Физика'];
console.log(subjects.length);
console.log(subjects[0]);
console.log(subjects[subjects.length - 1]);

subjects.push('История');
console.log(subjects);
const removed = subjects.pop();
console.log('Удалили:', removed);

const numbers = [3, 8, 12, 5, 20, 1];
const doubled = numbers.map((x) => x * 2);
const big = numbers.filter((x) => x > 5);
console.log(doubled);
console.log(big);
console.log(numbers);
