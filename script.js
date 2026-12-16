// Ссылки подставляются из отдельного файла с контактами.
const emailLink = document.getElementById('email-link');
const phoneLink = document.getElementById('phone-link');
if (contacts.email) { emailLink.href = 'mailto:' + contacts.email; emailLink.textContent = contacts.email; }
else { emailLink.addEventListener('click', event => event.preventDefault()); }
if (contacts.phone) { phoneLink.href = 'tel:' + contacts.phone; phoneLink.textContent = contacts.phone; }
else { phoneLink.addEventListener('click', event => event.preventDefault()); }
for (const [id, url, label] of [['vk', contacts.vk, 'ВКонтакте'], ['tg', contacts.telegram, 'Telegram']]) {
  if (url) { const link = document.getElementById(id); link.href = url; link.setAttribute('aria-label', label); }
}
// Проверка полей перед открытием почтового приложения.
const form = document.getElementById('message-form');
const status = document.getElementById('status');
form.addEventListener('submit', function(event) {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  status.classList.add('error');
  if (!name || !message) { status.textContent = 'Заполни имя и сообщение.'; return; }
  if (!email.includes('@') || !form.elements.email.validity.valid) { status.textContent = 'Проверь адрес электронной почты.'; return; }
  status.classList.remove('error');
  if (!contacts.email) { status.textContent = 'Поля заполнены правильно. Почта получателя пока не настроена.'; return; }
  const body = 'Имя: ' + name + '\nEmail: ' + email + '\n\n' + message;
  window.location.href = 'mailto:' + contacts.email + '?subject=' + encodeURIComponent('Сообщение с сайта') + '&body=' + encodeURIComponent(body);
  status.textContent = 'Письмо подготовлено в почтовом приложении.';
});
