console.log('Интерактивная страница подключена');

const container = document.querySelector('#container');

const newParagraph = document.createElement('p');

newParagraph.textContent = 'Этот абзац создан с помощью JavaScript';

container.append(newParagraph);

const taskInput = document.querySelector('#task-input');
const addTaskBtn = document.querySelector('#add-task');
const taskList = document.querySelector('#task-list');

addTaskBtn.addEventListener('click', function () {
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    alert('Введите название задачи');
    return;
  }

  const li = document.createElement('li');
  li.textContent = taskText + ' ';

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Удалить';

  deleteBtn.addEventListener('click', function () {
    li.remove();
  });

  li.append(deleteBtn);
  taskList.append(li);

  taskInput.value = '';
});

const questions = document.querySelectorAll('.question');

for (const question of questions) {
  question.addEventListener('click', function () {
    const answer = question.nextElementSibling;

    answer.classList.toggle('open');
  });
}

const images = [
  'https://picsum.photos',
  'https://picsum.photos',
  'https://picsum.photos'
];

let currentSlide = 0;

const sliderImage = document.querySelector('#slider-image');
const slideNumber = document.querySelector('#slide-number');
const nextBtn = document.querySelector('#next-slide');
const prevBtn = document.querySelector('#prev-slide');

function showSlide() {
  sliderImage.src = images[currentSlide];

  slideNumber.textContent = `Изображение ${currentSlide + 1} из ${images.length}`;
}

nextBtn.addEventListener('click', function () {
  currentSlide++;

  if (currentSlide >= images.length) {
    currentSlide = 0;
  }

  showSlide();
});

prevBtn.addEventListener('click', function () {
  currentSlide--;

  if (currentSlide < 0) {
    currentSlide = images.length - 1;
  }

  showSlide();
});

showSlide();
