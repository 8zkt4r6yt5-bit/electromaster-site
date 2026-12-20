const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const subject = encodeURIComponent('Заявка с сайта ЭлектроМастер');
  const body = encodeURIComponent(
    `Имя: ${data.get('name')}\nКонтакт: ${data.get('contact')}\nЗадача: ${data.get('message')}`
  );

  // Замените адрес на реальную почту владельца сайта.
  const recipient = 'hello@electromaster.example';
  formNote.textContent = 'Открываем почтовую программу. Если она не запустилась, напишите на hello@electromaster.example.';
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});


// Демонстрационный калькулятор: условные ставки, которые нужно заменить
// на согласованные расценки конкретного исполнителя.
const calcType = document.getElementById('calcType');
const calcQuantity = document.getElementById('calcQuantity');
const calcQuantityLabel = document.getElementById('calcQuantityLabel');
const calcHint = document.getElementById('calcHint');
const calcResult = document.getElementById('calcResult');
const calcDescription = document.getElementById('calcDescription');
const calcContact = document.getElementById('calcContact');

const calculatorRates = {
  point: { rate: 1800, label: 'Количество точек', unit: 'электроточек', hint: 'Укажите примерное количество розеток, выключателей и выводов.', title: 'монтажа электроточек' },
  diagnostics: { rate: 2500, label: 'Количество часов', unit: 'часов', hint: 'Укажите примерную продолжительность диагностики. Минимальный выезд и условия уточняются отдельно.', title: 'диагностики' },
  equipment: { rate: 1500, label: 'Количество единиц', unit: 'единиц оборудования', hint: 'Укажите примерное количество устройств для замены.', title: 'замены оборудования' },
  shield: { rate: 12000, label: 'Количество щитов', unit: 'щитов', hint: 'Укажите количество щитов. Состав и сложность работ сильно влияют на стоимость.', title: 'работ со щитом' }
};
const formatRub = value => `${Math.round(value).toLocaleString('ru-RU')} ₽`;
function updateCalculator() {
  const config = calculatorRates[calcType.value];
  const quantity = Math.min(500, Math.max(1, Number.parseInt(calcQuantity.value, 10) || 1));
  calcQuantity.value = quantity;
  calcQuantityLabel.textContent = config.label;
  calcHint.textContent = config.hint;
  const midpoint = config.rate * quantity;
  const low = midpoint * 0.8;
  const high = midpoint * 1.2;
  calcResult.textContent = `${formatRub(low)}–${formatRub(high)}`;
  calcDescription.textContent = `Условный ориентир для ${quantity} ${config.unit}: ${config.title}.`;
  const message = `Здравствуйте! Подскажите по задаче: ${config.title}; объём — ${quantity} ${config.unit}. На калькуляторе получился ориентир ${formatRub(low)}–${formatRub(high)}. Прошу уточнить стоимость после оценки объекта.`;
  calcContact.dataset.message = message;
}
calcType.addEventListener('change', updateCalculator);
calcQuantity.addEventListener('input', updateCalculator);
calcContact.addEventListener('click', () => {
  const messageField = document.querySelector('#contactForm textarea[name="message"]');
  if (messageField && !messageField.value) messageField.value = calcContact.dataset.message || '';
});
updateCalculator();
