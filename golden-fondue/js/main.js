// Enhance Bootstrap's accessible click and keyboard dropdown behavior.
document.querySelectorAll('.dropdown').forEach(dropdown => {
  const toggle = dropdown.querySelector('[data-bs-toggle="dropdown"]');
  const menu = dropdown.querySelector('.dropdown-menu');
  dropdown.addEventListener('shown.bs.dropdown', () => menu.classList.add('menu-enter'));
  dropdown.addEventListener('hidden.bs.dropdown', () => menu.classList.remove('menu-enter'));
  // Hover is an optional enhancement for desktop mouse users.
  if (window.bootstrap) {
    const instance = bootstrap.Dropdown.getOrCreateInstance(toggle);
    const desktop = () => matchMedia('(min-width: 992px) and (hover: hover) and (pointer: fine)').matches;
    let timer;
    dropdown.addEventListener('mouseenter', () => { clearTimeout(timer); if (desktop()) instance.show(); });
    dropdown.addEventListener('mouseleave', () => { if (desktop()) timer = setTimeout(() => { if (!menu.contains(document.activeElement)) instance.hide(); }, 180); });
  }
});
// Demonstration only: validate locally without sending personal data.
const form = document.querySelector('#contact-form');
form?.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#form-status').textContent = 'Your form is valid. This demonstration does not send messages.';
});
document.querySelector('#year').textContent = new Date().getFullYear();
