const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => nav.classList.toggle('open'));

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

document.getElementById('year').textContent = new Date().getFullYear();

function sendMessage(event) {
  event.preventDefault();
  document.getElementById('form-message').textContent =
    'Thank you. Your enquiry form is ready to be connected to the school email/server.';
  event.target.reset();
}
