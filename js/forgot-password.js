document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('forgotForm');
  const email = document.getElementById('email');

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

    if (!email.value.trim()) {
      showError(email, "Email yoki telefon kiritilishi shart");
      ok = false;
    } else if (!validEmailOrPhone(email.value.trim())) {
      showError(email, "Iltimos haqiqiy email yoki telefon kiriting");
      ok = false;
    } else {
      showError(email, '');
    }

    if (!ok) return;

    // Simulyatsiya: parolni qayta o'rnatish
    alert(`Parolni qayta o'rnatish linki: ${email.value} ga yuborildi!`);
    // window.location.href = '/login.html';
  });
});
