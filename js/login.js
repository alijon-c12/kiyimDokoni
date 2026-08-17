document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const firstName = document.getElementById('firstName');
  const lastName = document.getElementById('lastName');
  const password = document.getElementById('password');
  const remember = document.getElementById('remember');
  const toggle = document.querySelector('.toggle');
  const submitButton = form ? form.querySelector('button[type="submit"]') : null;
  const modal = document.getElementById('loginSuccessModal');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalMessage = document.getElementById('modalMessage');

  if (!form || !firstName || !lastName || !password) {
    return;
  }

  const redirectUrl = './kiyimlar.html';

  const setButtonLoading = (loading) => {
    if (!submitButton) return;
    submitButton.disabled = loading;
    submitButton.classList.toggle('loading', loading);
    submitButton.textContent = loading ? 'Kirish...' : 'Kirish';
  };

  const showModal = (name) => {
    if (!modal) return;
    if (modalTitle) {
      modalTitle.textContent = `Xush kelibsiz, ${name}!`;
    }
    if (modalMessage) {
      modalMessage.textContent = 'Kiyimlar bo\'limiga o\'tilmoqda...';
    }
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
  };

  const hideModal = () => {
    if (!modal) return;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
  };

  if (toggle) {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const icon = toggle.querySelector('.icon');
      if (password.type === 'password') {
        password.type = 'text';
        if (icon) icon.textContent = '👁️‍🗨️';
      } else {
        password.type = 'password';
        if (icon) icon.textContent = '👁️';
      }
    });
  }

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      hideModal();
      window.location.href = redirectUrl;
    });
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        hideModal();
        window.location.href = redirectUrl;
      }
    });
  }

  function showError(el, msg) {
    const inputGroup = el.closest('.input-group');
    const small = inputGroup ? inputGroup.querySelector('.error') : null;
    if (small) {
      small.textContent = msg || '';
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;

    if (!firstName.value.trim() || firstName.value.trim().length < 2) {
      showError(firstName, 'Ismingizni kiriting (kamida 2 belgi)');
      ok = false;
    } else {
      showError(firstName, '');
    }

    if (!lastName.value.trim() || lastName.value.trim().length < 2) {
      showError(lastName, 'Familyangizni kiriting (kamida 2 belgi)');
      ok = false;
    } else {
      showError(lastName, '');
    }

    if (!password.value || password.value.length < 6) {
      showError(password, "Parol kamida 6 ta belgidan iborat bo'lishi kerak");
      ok = false;
    } else {
      showError(password, '');
    }

    if (!ok) return;

    setButtonLoading(true);

    setTimeout(() => {
      const userFullName = `${firstName.value.trim()} ${lastName.value.trim()}`;

      if (remember && remember.checked) {
        const userData = {
          firstName: firstName.value.trim(),
          lastName: lastName.value.trim(),
          loggedIn: true,
        };
        localStorage.setItem('kd_user', JSON.stringify(userData));
      }

      setButtonLoading(false);
      showModal(userFullName);

      setTimeout(() => {
        window.location.href = redirectUrl;
      }, 1400);
    }, 1200);
  });
});
