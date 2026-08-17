document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registerForm');
  const fullName = document.getElementById('fullName');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirmPassword');
  const agree = document.getElementById('agree');
  const toggles = document.querySelectorAll('.toggle');

  // Password toggle functionality
  toggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const icon = toggle.querySelector('.icon');
      const input = toggle.parentElement.querySelector('input');
      
      if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = '👁️‍🗨️';
      } else {
        input.type = 'password';
        icon.textContent = '👁️';
      }
    });
  });

  function showError(el, msg) {
    const small = el.parentElement.querySelector('.error');
    small.textContent = msg || '';
  }

  function validEmailOrPhone(value) {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRe = /^\+?\d{9,15}$/;
    return emailRe.test(value) || phoneRe.test(value);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;

    // Fullname validation
    if (!fullName.value.trim() || fullName.value.trim().length < 3) {
      showError(fullName, "Kamida 3 ta belgi kiritilishi kerak");
      ok = false;
    } else {
      showError(fullName, '');
    }

    // Email validation
    if (!email.value.trim()) {
      showError(email, "Email yoki telefon kiritilishi shart");
      ok = false;
    } else if (!validEmailOrPhone(email.value.trim())) {
      showError(email, "Iltimos haqiqiy email yoki telefon kiriting");
      ok = false;
    } else {
      showError(email, '');
    }

    // Password validation
    if (!password.value || password.value.length < 6) {
      showError(password, "Parol kamida 6 ta belgidan iborat bo'lishi kerak");
      ok = false;
    } else {
      showError(password, '');
    }

    // Confirm password validation
    if (password.value !== confirmPassword.value) {
      showError(confirmPassword, "Parollar mos kelmaydi");
      ok = false;
    } else {
      showError(confirmPassword, '');
    }

    // Agreement validation
    if (!agree.checked) {
      showError(agree, "Shartlarga rozimanlik kiritilishi shart");
      ok = false;
    }

    if (!ok) return;

    // Success
    alert('Ro\'yxatdan o\'tish muvaffaqiyatli — demo');
    // window.location.href = '/login.html';
  });
});
