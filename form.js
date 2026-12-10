console.log('Проверка формы подключена');

const form = document.querySelector('#registration-form');
const nameInput = document.querySelector('#student-name');
const emailInput = document.querySelector('#student-email');
const passwordInput = document.querySelector('#student-password');
const result = document.querySelector('#result');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (name === '') {
    result.textContent = 'Введите имя';
    result.className = 'error';
    return;
  }

  if (name.length < 2) {
 result.textContent = 'Имя слишком короткое';
 result.className = 'error';
 return;
}

  if (!email.includes('@') || !email.includes('.')) {
    result.textContent = 'Неверный email';
    result.className = 'error';
    return;
  }

  if (password.length < 6) {
    result.textContent = 'Пароль слишком короткий';
    result.className = 'error';
    return;
  }

  result.textContent = `Данные проверены. Привет, ${name}!`;
  result.className = 'success';
  
});

const saveBtn = document.querySelector('#save-name');
const showBtn = document.querySelector('#show-name');
const deleteBtn = document.querySelector('#delete-name');
const savedResult = document.querySelector('#saved-result');

saveBtn.addEventListener('click', function () {
  const name = nameInput.value.trim();

  if (name === '') {
    savedResult.textContent = 'Сначала введите имя';
    return;
  }

  localStorage.setItem('studentName', name);
  savedResult.textContent = 'Имя сохранено';
});

showBtn.addEventListener('click', function () {
  const name = localStorage.getItem('studentName');

  if (name === null) {
    savedResult.textContent = 'Имя не сохранено';
  } else {
    savedResult.textContent = 'Ваше имя: ' + name;
  }
});

deleteBtn.addEventListener('click', function () {
  localStorage.removeItem('studentName');
  savedResult.textContent = 'Имя удалено';
});

const themeBtn = document.querySelector('#theme-btn');

const theme = localStorage.getItem('theme');

if (theme === 'dark') {
  document.body.classList.add('dark');
}

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});
