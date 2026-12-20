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
