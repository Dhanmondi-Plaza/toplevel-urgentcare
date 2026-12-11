document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const menu = document.querySelector('details.clinic-menu[open]');
  if (menu) {
    menu.open = false;
    menu.querySelector('summary').focus();
    return;
  }
  const button = document.querySelector('#hamburger-btn[aria-expanded="true"]');
  if (button) {
    button.click();
    button.focus();
  }
});
