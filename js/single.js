document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

  if (!productId) {
    window.location.href = 'kiyimlar.html';
    return;
  }

  // Redirect to main catalog view where modal handles it
  window.location.href = `kiyimlar.html?id=${productId}`;
});
