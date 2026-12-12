const nav = document.querySelector('.nav');
const navToggle = document.querySelector('.nav-toggle');
const dialog = document.querySelector('#account-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogCopy = document.querySelector('#dialog-copy');
const form = document.querySelector('#demo-form');

navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('[data-open-account]').forEach((button) => {
  button.addEventListener('click', () => {
    dialogTitle.textContent = 'Start with NovaBank';
    dialogCopy.textContent = 'Create a demonstration profile. No real financial account will be opened.';
    dialog.showModal();
  });
});

document.querySelectorAll('[data-open-login]').forEach((button) => {
  button.addEventListener('click', () => {
    dialogTitle.textContent = 'Log in to NovaBank';
    dialogCopy.textContent = 'This is a fictional demo; do not enter real account credentials.';
    dialog.showModal();
  });
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = new FormData(form).get('name');
  dialogTitle.textContent = `Welcome, ${name || 'friend'}!`;
  dialogCopy.textContent = 'Demo profile created locally. No data was sent or stored.';
  form.reset();
});
