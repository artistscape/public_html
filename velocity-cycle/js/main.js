// Desktop hover enhancement; Bootstrap handles clicks, keyboard and mobile collapse.
const desktop = matchMedia('(min-width: 992px) and (hover: hover)');
if (window.bootstrap) {
 document.querySelectorAll('.navbar .dropdown').forEach(item => {
  const toggle = item.querySelector('[data-bs-toggle="dropdown"]');
  const menu = bootstrap.Dropdown.getOrCreateInstance(toggle);
  item.addEventListener('mouseenter', () => { if (desktop.matches) menu.show(); });
  item.addEventListener('mouseleave', () => { if (desktop.matches && !item.contains(document.activeElement)) menu.hide(); });
 });
}
// Filter product cards and support category links from the navigation.
const filter = document.querySelector('#filter');
if (filter) {
 const apply = () => document.querySelectorAll('[data-category]').forEach(card => card.classList.toggle('d-none', filter.value !== 'all' && card.dataset.category !== filter.value));
 const type = new URLSearchParams(location.search).get('type');
 if ([...filter.options].some(option => option.value === type)) filter.value = type;
 filter.addEventListener('change', apply); apply();
}
// Demonstration form: validate locally without sending personal data.
const form = document.querySelector('#contactForm');
if (form) form.addEventListener('submit', event => {
 event.preventDefault(); form.classList.add('was-validated');
 document.querySelector('#formStatus').textContent = form.checkValidity() ? 'Validation successful. This demo does not send messages.' : 'Please correct the highlighted fields.';
});