console.log('DOM подключён');

const mainTitle = document.querySelector('#main-title');
mainTitle.textContent = 'Моя первая работа с DOM';

const message = document.querySelector('#message');
message.textContent = 'Теперь я умею менять содержимое страницы!';

const studentName = 'Пазин Даниил';
const studentGroup = 'ИС-2К-25';
const studentAge = '17'

document.querySelector('#student-name').textContent = `Студент: ${studentName}`;
document.querySelector('#student-group').textContent = `Группа: ${studentGroup}`;

const productCard = document.querySelector('#product-card');

productCard.style.backgroundColor = '#e8f4ff';
productCard.style.padding = '20px';
productCard.style.border = '2px solid blue';
productCard.style.borderRadius = '10px';

const productPrice = document.querySelector('#product-price');

productPrice.style.color = 'green';
productPrice.style.fontWeight = 'bold';

const items = document.querySelectorAll('#subjects li');

console.log('Количество предметов:', items.length);

for (const item of items) {
  item.style.color = 'darkblue';
  item.style.fontSize = '20px';
}

const statusText = document.querySelector('#status');

statusText.classList.add('success');
statusText.textContent = 'Статус: выполнено';
