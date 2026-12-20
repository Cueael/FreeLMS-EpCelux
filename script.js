const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

const footerParagraph = document.querySelector('footer p');
if (footerParagraph) {
  footerParagraph.innerHTML = '© 2026 FreeLMS CARIBBEAN, .LDA · <a href="mailto:es43643764intlmonchecksedu@gmail.com">es43643764intlmonchecksedu@gmail.com</a>. Since 4th Of 07 2021';
}

const achievementRecords = document.querySelector('#achievement-records');
if (achievementRecords) {
  const openingBalance = Number(achievementRecords.dataset.openingBalance);
  const config = window.FREELMS_SUPABASE_CONFIG;
  const recordsStatus = document.querySelector('#records-status');
  const recordsBalance = document.querySelector('#records-balance-value');
  const recordsList = document.querySelector('#records-list');
  const loginForm = document.querySelector('#records-login-form');
  const staffControls = document.querySelector('#records-staff-controls');
  const recordsForm = document.querySelector('#records-form');
  const cancelEditButton = document.querySelector('#records-cancel-edit');
  const formatPoints = new Intl.NumberFormat('en-US');
  let accessToken = null;
  let editingRecordId = null;

  const setRecordsStatus = (message) => {
    recordsStatus.textContent = message;
  };

  const renderLocalRecords = () => {
    const localRecords = [
      { name: 'EVIENS Celucien', ldapoints: '457,234', grade: '100%', agenda: 'Manager', todo: 'Connects all places that moves a business with FreeLMS CARIBBEAN, .LDA.', photo: 'assets/eviens-celucien.jpg' },
      { name: 'Jonas Brisse', ldapoints: '52', grade: '19%', agenda: 'Commission communicator', todo: 'Enforce the Insight Policy CEO.' },
      { name: 'Mr. ADJISSO Eric', ldapoints: '25', grade: '100%', agenda: 'Commission communicater in Regents Benin, Ensure America/Professors agenda', todo: 'enforce the Insight Policy CEO, to CFC Benin, IMF there in Africa and with, & EUROPEAN UNION.' },
      { name: 'Reverend Pst. Reginald Duval', ldapoints: '25', grade: '100%', agenda: 'Commission InNET', todo: 'eWallet Insight Policy Agents Of North West Hispaniola, North Haïti.' },
      { name: 'Cordonates General Northerns, Louis Ostain #VIKTWA SOLUTION FormLEIN', ldapoints: '25', grade: '100%', agenda: 'L’Etat & State agent', todo: 'CG. Native empower the Insight Policy CEO.' }
    ];
    const searchLabel = document.createElement('label');
    searchLabel.htmlFor = 'local-record-search';
    searchLabel.textContent = 'Search records by student name or agenda';
    const searchInput = document.createElement('input');
    searchInput.id = 'local-record-search';
    searchInput.type = 'search';
    searchInput.placeholder = 'Enter a student name or agenda';
    searchInput.setAttribute('aria-controls', 'records-list');
    searchInput.className = 'record-search';
    recordsList.before(searchLabel, searchInput);

    const render = () => {
      const query = searchInput.value.trim().toLocaleLowerCase();
      const matches = localRecords.filter((record) =>
        `${record.name} ${record.agenda}`.toLocaleLowerCase().includes(query)
      );
      recordsList.replaceChildren();
      if (matches.length === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.textContent = 'No student records match your search.';
        recordsList.append(emptyMessage);
        return;
      }
      for (const record of matches) {
        const card = document.createElement('article');
        card.className = 'notice-card';
        if (record.photo) {
          const photo = document.createElement('img');
          photo.className = 'achievement-record-photo';
          photo.src = record.photo;
          photo.alt = `Portrait of ${record.name}`;
          photo.loading = 'lazy';
          card.append(photo);
        }
        const name = document.createElement('h3');
        name.textContent = record.name;
        card.append(name);
        for (const [label, value] of [['LDAPoints', record.ldapoints], ['Grade', record.grade], ['Agenda', record.agenda], ['To do', record.todo]]) {
          const detail = document.createElement('p');
          const labelElement = document.createElement('strong');
          labelElement.textContent = `${label}: `;
          detail.append(labelElement, document.createTextNode(value));
          card.append(detail);
        }
        recordsList.append(card);
      }
    };
    searchInput.addEventListener('input', render);
    render();
  };

  const apiRequest = async (path, options = {}) => {
    const response = await fetch(`${config.url.replace(/\/+$/, '')}/${path}`, {
      ...options,
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${accessToken || config.anonKey}`,
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers
      }
    });
    const responseText = await response.text();
    const responseBody = responseText ? JSON.parse(responseText) : null;
    if (!response.ok) {
      if (response.status === 401 && accessToken) {
        accessToken = null;
        staffControls.hidden = true;
        loginForm.hidden = false;
      }
      throw new Error(responseBody?.message || responseBody?.msg || responseBody?.error_description || `Request failed (${response.status}).`);
    }
    return responseBody;
  };

  const beginEdit = (record) => {
    editingRecordId = record.id;
    recordsForm.elements.studentName.value = record.student_name;
    recordsForm.elements.points.value = record.ldapoints_delta;
    recordsForm.elements.grade.value = record.grade || '';
    recordsForm.elements.agenda.value = record.agenda || '';
    document.querySelector('#records-form-title').textContent = 'Edit record';
    recordsForm.querySelector('button[type="submit"]').textContent = 'Update record';
    cancelEditButton.hidden = false;
    recordsForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const clearEdit = () => {
    editingRecordId = null;
    recordsForm.reset();
    document.querySelector('#records-form-title').textContent = 'Add a record';
    recordsForm.querySelector('button[type="submit"]').textContent = 'Save record';
    cancelEditButton.hidden = true;
  };

  const loadRecords = async () => {
    setRecordsStatus('Loading achievement records…');
    const records = await apiRequest(
      'rest/v1/student_achievement_records?select=id,student_name,ldapoints_delta,grade,agenda,created_at&order=created_at.desc'
    );
    const positiveRecords = records.filter((record) => record.ldapoints_delta > 0);
    const negativeRecords = records.filter((record) => record.ldapoints_delta < 0);
    let currentBalance;

    if (records.length > 0 && negativeRecords.length === 0) {
      const positiveTotal = positiveRecords.reduce((total, record) => total + record.ldapoints_delta, 0);
      currentBalance = 457233 + positiveTotal;
    } else if (records.length > 0 && positiveRecords.length === 0) {
      const negativeTotal = negativeRecords.reduce((total, record) => total + Math.abs(record.ldapoints_delta), 0);
      currentBalance = 457235 - negativeTotal;
    } else {
      const adjustmentTotal = records.reduce((total, record) => total + record.ldapoints_delta, 0);
      currentBalance = openingBalance + adjustmentTotal;
    }
    recordsBalance.textContent = `${formatPoints.format(currentBalance)} LDAPoints`;
    recordsList.replaceChildren();

    if (records.length === 0) {
      const emptyMessage = document.createElement('p');
      emptyMessage.textContent = 'No achievement adjustments have been added yet.';
      recordsList.append(emptyMessage);
    }

    for (const record of records) {
      const card = document.createElement('article');
      card.className = 'notice-card';
      if (record.student_name.trim().toLocaleLowerCase() === 'eviens celucien') {
        const photo = document.createElement('img');
        photo.className = 'achievement-record-photo';
        photo.src = 'assets/eviens-celucien.jpg';
        photo.alt = 'Portrait of EVIENS Celucien';
        photo.loading = 'lazy';
        card.append(photo);
      }
      const name = document.createElement('h3');
      name.textContent = record.student_name;
      card.append(name);

      const points = document.createElement('p');
      const pointsLabel = document.createElement('strong');
      pointsLabel.textContent = 'LDAPoints: ';
      points.append(pointsLabel, document.createTextNode(`${record.ldapoints_delta > 0 ? '+' : ''}${formatPoints.format(record.ldapoints_delta)}`));
      card.append(points);

      for (const [label, value] of [['Grade', record.grade], ['Agenda or note', record.agenda]]) {
        if (!value) continue;
        const detail = document.createElement('p');
        const labelElement = document.createElement('strong');
        labelElement.textContent = `${label}: `;
        detail.append(labelElement, document.createTextNode(value));
        card.append(detail);
      }

      if (accessToken) {
        const actions = document.createElement('div');
        actions.className = 'record-actions';
        const editButton = document.createElement('button');
        editButton.className = 'button button-secondary';
        editButton.type = 'button';
        editButton.textContent = 'Edit';
        editButton.addEventListener('click', () => beginEdit(record));
        const deleteButton = document.createElement('button');
        deleteButton.className = 'button button-secondary';
        deleteButton.type = 'button';
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', async () => {
          if (!window.confirm(`Delete the record for ${record.student_name}?`)) return;
          try {
            await apiRequest(`rest/v1/student_achievement_records?id=eq.${encodeURIComponent(record.id)}`, {
              method: 'DELETE'
            });
            if (editingRecordId === record.id) clearEdit();
            await loadRecords();
          } catch (error) {
            setRecordsStatus(`Could not delete the record: ${error.message}`);
          }
        });
        actions.append(editButton, deleteButton);
        card.append(actions);
      }
      recordsList.append(card);
    }
    setRecordsStatus('Achievement records are up to date.');
  };

  if (!config?.url || !config?.anonKey || config.url.includes('YOUR-PROJECT')) {
    recordsBalance.textContent = `${formatPoints.format(openingBalance)} LDAPoints (opening balance)`;
    renderLocalRecords();
    setRecordsStatus('Showing previously listed records. These entries are user-provided and unverified, and are not synced with the shared database. Follow the Supabase setup steps in README.md to connect this page.');
    loginForm.hidden = true;
  } else {
    loadRecords().catch((error) => {
      recordsBalance.textContent = `${formatPoints.format(openingBalance)} LDAPoints (opening balance)`;
      setRecordsStatus(`Could not load shared records: ${error.message}`);
    });

    loginForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const submitButton = loginForm.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      setRecordsStatus('Signing in…');
      try {
        const formData = new FormData(loginForm);
        const session = await apiRequest('auth/v1/token?grant_type=password', {
          method: 'POST',
          body: JSON.stringify({
            email: formData.get('email'),
            password: formData.get('password')
          })
        });
        if (session.user?.app_metadata?.student_records_staff !== true) {
          loginForm.reset();
          await loadRecords();
          setRecordsStatus('This account is not authorized to manage achievement records. Contact a site administrator.');
          return;
        }
        accessToken = session.access_token;
        loginForm.hidden = true;
        staffControls.hidden = false;
        loginForm.reset();
        await loadRecords();
      } catch (error) {
        setRecordsStatus(`Sign-in failed: ${error.message}`);
      } finally {
        submitButton.disabled = false;
      }
    });

    document.querySelector('#records-sign-out').addEventListener('click', () => {
      accessToken = null;
      staffControls.hidden = true;
      loginForm.hidden = false;
      clearEdit();
      loadRecords().catch((error) => setRecordsStatus(`Could not load shared records: ${error.message}`));
      setRecordsStatus('Signed out.');
    });

    cancelEditButton.addEventListener('click', clearEdit);
    recordsForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const submitButton = recordsForm.querySelector('button[type="submit"]');
      const formData = new FormData(recordsForm);
      const pointChange = Number(formData.get('points'));
      if (!Number.isSafeInteger(pointChange) || pointChange === 0) {
        setRecordsStatus('Enter a non-zero whole number of LDAPoints. Use a negative number to deduct.');
        return;
      }
      submitButton.disabled = true;
      const record = {
        student_name: String(formData.get('studentName')).trim(),
        ldapoints_delta: pointChange,
        grade: String(formData.get('grade')).trim() || null,
        agenda: String(formData.get('agenda')).trim() || null
      };
      try {
        const query = editingRecordId
          ? `rest/v1/student_achievement_records?id=eq.${encodeURIComponent(editingRecordId)}`
          : 'rest/v1/student_achievement_records';
        await apiRequest(query, {
          method: editingRecordId ? 'PATCH' : 'POST',
          headers: { Prefer: 'return=representation' },
          body: JSON.stringify(record)
        });
        clearEdit();
        await loadRecords();
      } catch (error) {
        setRecordsStatus(`Could not save the record: ${error.message}`);
      } finally {
        submitButton.disabled = false;
      }
    });
  }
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
  if (status) status.textContent = 'Opening your email application. Review and send the prepared message to complete your interest submission.';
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
  const to = 'es43643764intlmonchecksedu@gmail.com';
  const status = document.querySelector('#payment-support-status');
  if (status) {
    status.textContent = 'Opening your email application with es43643764intlmonchecksedu@gmail.com in the To field. Review and send the message.';
  }
  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
});
