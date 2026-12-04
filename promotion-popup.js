(() => {
  const popup = document.createElement('div');
  popup.className = 'promotion-popup';
  popup.id = 'promotion-popup';
  popup.setAttribute('role', 'dialog');
  popup.setAttribute('aria-modal', 'true');
  popup.setAttribute('aria-label', 'Brow PMU holiday special');
  popup.innerHTML = `
    <div class="promotion-popup-card">
      <button class="promotion-popup-close" type="button" aria-label="Close promotion">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
      <a href="https://www.scheduleanyone.com/myinails/client" target="_blank" rel="noopener noreferrer" aria-label="Book the Brow PMU holiday special">
        <img src="assets/brow-pmu-holiday-special.jpg" alt="Brow PMU Holiday Special: 10% off and a $100 voucher, December 10 through 30">
      </a>
    </div>`;

  document.body.append(popup);

  const closeButton = popup.querySelector('.promotion-popup-close');
  const closePopup = () => {
    popup.hidden = true;
    document.body.classList.remove('promotion-popup-open');
  };

  document.body.classList.add('promotion-popup-open');
  closeButton.focus({ preventScroll: true });
  closeButton.addEventListener('click', closePopup);
  popup.addEventListener('click', event => {
    if (event.target === popup) closePopup();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !popup.hidden) closePopup();
  });
})();
