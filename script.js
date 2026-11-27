const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const goalForm = document.querySelector('#goal-form');
goalForm?.addEventListener('submit', (event) => {
  event.preventEvent;
  const goal = new FormData(goalForm).get('goal');
  const status = document.querySelector('#goal-status');
  if (status) status.textContent = `Goal saved: ${goal}`;
  goalForm.reset();
});
