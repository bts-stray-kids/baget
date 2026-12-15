(() => {
  const form = document.getElementById('gl-subscribe-form');
  if (!form) return;

  const nameInput = document.getElementById('gl-sub-name');
  const emailInput = document.getElementById('gl-sub-email');
  const consentInput = document.getElementById('gl-sub-consent');
  const submitBtn = document.getElementById('gl-sub-submit');

  const nameError = document.getElementById('gl-name-error');
  const emailError = document.getElementById('gl-email-error');
  const consentError = document.getElementById('gl-consent-error');
  const statusEl = document.getElementById('gl-sub-status');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setStatus(message, type = '') {
    statusEl.textContent = message;
    statusEl.className = 'gl-newsletter__status';
    if (type) statusEl.classList.add(type);
  }

  function validateName() {
    const value = nameInput.value.trim();
    if (!value) {
      nameInput.classList.add('is-invalid');
      nameInput.setAttribute('aria-invalid', 'true');
      nameError.textContent = 'Укажите имя.';
      return false;
    }
    if (value.length < 2) {
      nameInput.classList.add('is-invalid');
      nameInput.setAttribute('aria-invalid', 'true');
      nameError.textContent = 'Имя должно содержать минимум 2 символа.';
      return false;
    }
    nameInput.classList.remove('is-invalid');
    nameInput.removeAttribute('aria-invalid');
    nameError.textContent = '';
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      emailInput.classList.add('is-invalid');
      emailInput.setAttribute('aria-invalid', 'true');
      emailError.textContent = 'Укажите e-mail.';
      return false;
    }
    if (!emailPattern.test(value) || !emailInput.checkValidity()) {
      emailInput.classList.add('is-invalid');
      emailInput.setAttribute('aria-invalid', 'true');
      emailError.textContent = 'Введите корректный адрес электронной почты.';
      return false;
    }
    emailInput.classList.remove('is-invalid');
    emailInput.removeAttribute('aria-invalid');
    emailError.textContent = '';
    return true;
  }

  function validateConsent() {
    if (!consentInput.checked) {
      consentError.textContent = 'Подтвердите согласие на обработку данных.';
      return false;
    }
    consentError.textContent = '';
    return true;
  }

  function syncSubmitState() {
    submitBtn.disabled = !consentInput.checked;
  }

  nameInput.addEventListener('input', () => {
    if (nameError.textContent) validateName();
    setStatus('');
  });

  emailInput.addEventListener('input', () => {
    if (emailError.textContent) validateEmail();
    setStatus('');
  });

  consentInput.addEventListener('change', () => {
    syncSubmitState();
    validateConsent();
    setStatus('');
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    setStatus('');

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isConsentValid = validateConsent();

    if (!isNameValid || !isEmailValid || !isConsentValid) {
      setStatus('Проверьте правильность заполнения полей.', 'is-error');
      return;
    }

    const payload = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim().toLowerCase(),
      consent: true,
      doubleOptInRequired: true,
      timestamp: new Date().toISOString()
    };

    localStorage.setItem('gl_pending_subscription', JSON.stringify(payload));

    setStatus(
      `Заявка принята. Письмо со ссылкой для подтверждения подписки (double opt-in) отправлено на ${payload.email}.`,
      'is-success'
    );

    form.reset();
    syncSubmitState();
  });

  syncSubmitState();
})();
