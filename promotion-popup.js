(() => {
  const popup = document.querySelector('#promotion-popup');
  if (!popup) return;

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
