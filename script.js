const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

const footerParagraph = document.querySelector('footer p');
if (footerParagraph) {
  footerParagraph.innerHTML = '© 2026 FreeLMS CARIBBEAN, .LDA · <a href="mailto:EpCeluX@Gmail.Com">EpCeluX@Gmail.Com</a> · <a href="mailto:es43643764intlmonchecksedu@gmail.com">es43643764intlmonchecksedu@gmail.com</a>. Since 4th Of 07 2021';
}

if (window.location.pathname.toLowerCase().endsWith('/xecpanel.html')) {
  const studentRecords = [
    {
      name: 'EVIENS Celucien',
      ldapoints: '457,234',
      grade: '100%',
      agenda: 'Manager',
      todo: 'Connects all places that moves a business with FreeLMS CARIBBEAN, .LDA.'
    },
    {
      name: 'Jonas Brisse',
      ldapoints: '52',
      grade: '19%',
      agenda: 'Commission communicator',
      todo: 'Enforce the Insight Policy CEO.'
    },
    {
      name: 'Mr. ADJISSO Eric',
      ldapoints: '25',
      grade: '100%',
      agenda: 'Commission communicater in Regents Benin, Ensure America/Professors agenda',
      todo: 'enforce the Insight Policy CEO, to CFC Benin, IMF there in Africa and with, & EUROPEAN UNION.'
    },
    {
      name: 'Reverend Pst. Reginald Duval',
      ldapoints: '25',
      grade: '100%',
      agenda: 'Commission InNET',
      todo: 'eWallet Insight Policy Agents Of North West Hispaniola, North Haïti.'
    },
    {
      name: 'Cordonates General Northerns, Louis Ostain #VIKTWA SOLUTION FormLEIN',
      ldapoints: '25',
      grade: '100%',
      agenda: 'L’Etat & State agent',
      todo: 'CG. Native empower the Insight Policy CEO.'
    }
  ];

  const recordsSection = document.createElement('section');
  recordsSection.className = 'section narrow';
  const recordsHeading = document.createElement('h2');
  recordsHeading.textContent = 'Student achievement records';
  recordsSection.append(recordsHeading);

  const searchLabel = document.createElement('label');
  searchLabel.htmlFor = 'student-record-search';
  searchLabel.textContent = 'Search records by student name or agenda';
  const searchInput = document.createElement('input');
  searchInput.id = 'student-record-search';
  searchInput.type = 'search';
  searchInput.placeholder = 'Enter a student name or agenda';
  searchInput.setAttribute('aria-controls', 'student-record-results');
  recordsSection.append(searchLabel, searchInput);

  const resultsContainer = document.createElement('div');
  resultsContainer.id = 'student-record-results';
  resultsContainer.setAttribute('aria-live', 'polite');
  recordsSection.append(resultsContainer);

  const renderRecords = (query = '') => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const matchingRecords = studentRecords.filter((record) =>
      `${record.name} ${record.agenda}`.toLocaleLowerCase().includes(normalizedQuery)
    );
    resultsContainer.replaceChildren();

    if (matchingRecords.length === 0) {
      const noResults = document.createElement('p');
      noResults.textContent = 'No student records match your search.';
      resultsContainer.append(noResults);
      return;
    }

    for (const record of matchingRecords) {
      const card = document.createElement('article');
      card.className = 'notice-card';
      const name = document.createElement('h3');
      name.textContent = record.name;
      card.append(name);

      for (const [label, value] of [
        ['LDAPoints', record.ldapoints],
        ['Grade', record.grade],
        ['Agenda', record.agenda],
        ['To do', record.todo]
      ]) {
        const detail = document.createElement('p');
        const labelElement = document.createElement('strong');
        labelElement.textContent = `${label}: `;
        detail.append(labelElement, document.createTextNode(value));
        card.append(detail);
      }

      resultsContainer.append(card);
    }
  };

  searchInput.addEventListener('input', () => renderRecords(searchInput.value));
  renderRecords();
  document.querySelector('main')?.append(recordsSection);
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

const paymentSupportForm = document.querySelector('#payment-support-form');
paymentSupportForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(paymentSupportForm);
  const subject = encodeURIComponent('FreeLMS Caribbean — NatCASH transaction information');
  const body = encodeURIComponent([
    'NatCASH partner agent: 330057',
    `You cashed to — Program: ${data.get('cashTo')}`,
    `TransCode: ${data.get('transcode')}`,
    `Your Names: ${data.get('payerName')}`,
    `Amount sent: ${data.get('amountSent')}`,
    '',
    'Please verify this transaction information.'
  ].join('\n'));
  const to = 'EpCeluX@Gmail.Com';
  const cc = 'es43643764intlmonchecksedu@gmail.com';

  const status = document.querySelector('#payment-support-status');
  if (status) {
    status.textContent = 'Opening your email application with EpCeluX@Gmail.Com as the recipient and es43643764intlmonchecksedu@gmail.com copied (Cc). Review and send the message.';
  }

  window.location.href = `mailto:${to}?cc=${encodeURIComponent(cc)}&subject=${subject}&body=${body}`;
});
