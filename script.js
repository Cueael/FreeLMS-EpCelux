const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

const footerParagraph = document.querySelector('footer p');
if (footerParagraph) {
  footerParagraph.innerHTML = '© 2026 FreeLMS CARIBBEAN, .LDA · <a href="mailto:Epcelux@gmail.Com">Epcelux@gmail.Com</a>. Since 4th Of 07 2021';
}

const subscriptionForm = document.querySelector('#subscription-form');
subscriptionForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(subscriptionForm);
  const ageRange = String(data.get('ageRange') || '');
  const status = document.querySelector('#subscription-status');

  if (!['18-25', '26-35', '36-46'].includes(ageRange)) {
    if (status) status.textContent = 'Subscription interest is available for applicants aged 18–46.';
    return;
  }

  const subject = encodeURIComponent('FreeLMS Caribbean educational subscription interest');
  const body = encodeURIComponent([
    `First name: ${data.get('firstName')}`,
    `Last name: ${data.get('lastName')}`,
    `Email: ${data.get('email')}`,
    `Age range: ${ageRange}`,
    `City and department: ${data.get('cityDepartment')}`,
    `Learning interests: ${data.get('learningInterests')}`,
    'Subscription consent: Yes'
  ].join('\n'));

  window.location.href = `mailto:USUANELaDea@Yahoo.Com?subject=${subject}&body=${body}`;

  if (status) {
    status.textContent = 'Opening your email application. Review and send the prepared message to complete your interest submission.';
  }
});
