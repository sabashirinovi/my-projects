// Mobile navigation
const menuButton = document.getElementById('menu-button');
const navigation = document.getElementById('navigation');

menuButton.addEventListener('click', function () {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
navigation.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// Filter the existing HTML property cards.
const searchForm = document.getElementById('property-search');
const cards = document.querySelectorAll('.property-card');
const filterMessage = document.getElementById('filter-message');
const resetButton = document.getElementById('reset-filter');

function filterProperties() {
  const location = document.getElementById('location').value;
  const type = document.getElementById('type').value;
  const range = document.getElementById('price-range').value;
  let count = 0;

  cards.forEach(function (card) {
    const price = Number(card.dataset.price);
    const matchesLocation = !location || card.dataset.location === location;
    const matchesType = !type || card.dataset.type === type;
    const matchesPrice = !range ||
      (range === 'low' && price < 1000000) ||
      (range === 'mid' && price >= 1000000 && price <= 3000000) ||
      (range === 'high' && price > 3000000);
    const visible = matchesLocation && matchesType && matchesPrice;
    card.hidden = !visible;
    if (visible) count++;
  });

  filterMessage.hidden = false;
  filterMessage.textContent = count
    ? count + (count === 1 ? ' residence found.' : ' residences found.')
    : 'No residences match these filters.';
  resetButton.hidden = false;
  document.getElementById('residences').scrollIntoView({ behavior: 'smooth' });
}

searchForm.addEventListener('submit', function (event) {
  event.preventDefault();
  filterProperties();
});
resetButton.addEventListener('click', function () {
  searchForm.reset();
  cards.forEach(card => card.hidden = false);
  filterMessage.hidden = true;
  resetButton.hidden = true;
});
document.getElementById('search-button').addEventListener('click', function () {
  searchForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  document.getElementById('location').focus({ preventScroll: true });
});

// Review carousel: moves HTML cards without generating any markup.
const reviewGrid = document.getElementById('review-grid');
document.getElementById('next-review').addEventListener('click', function () {
  reviewGrid.append(reviewGrid.firstElementChild);
});
document.getElementById('previous-review').addEventListener('click', function () {
  reviewGrid.prepend(reviewGrid.lastElementChild);
});

// Modal dialogs
const signupDialog = document.getElementById('signup-dialog');
const signupDescription = document.getElementById('signup-description');
const faqDialog = document.getElementById('faq-dialog');
const supportDialog = document.getElementById('support-dialog');
const infoDialog = document.getElementById('info-dialog');
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3500);
}

document.querySelectorAll('.signup-button').forEach(function (button) {
  button.addEventListener('click', function () {
    signupDescription.textContent = 'Join Dwello and start exploring your dream home.';
    signupDialog.showModal();
  });
});

document.querySelectorAll('.property-signup').forEach(function (button) {
  button.addEventListener('click', function () {
    const property = button.closest('.property-card');
    signupDescription.textContent = 'Request information about this residence in ' + property.dataset.location + '.';
    signupDialog.showModal();
  });
});

document.querySelectorAll('.close-dialog').forEach(function (button) {
  button.addEventListener('click', function () {
    button.closest('dialog').close();
  });
});

document.getElementById('signup-form').addEventListener('submit', function (event) {
  event.preventDefault();
  event.currentTarget.reset();
  signupDialog.close();
  showToast('Demo submitted. No account was created.');
});

document.querySelectorAll('#faq-button, [data-faq]').forEach(button => {
  button.addEventListener('click', () => faqDialog.showModal());
});

document.querySelectorAll('#support-button, [data-support]').forEach(button => {
  button.addEventListener('click', () => supportDialog.showModal());
});

document.getElementById('support-form').addEventListener('submit', function (event) {
  event.preventDefault();
  event.currentTarget.reset();
  supportDialog.close();
  showToast('Demo message received. No email was sent.');
});

document.querySelectorAll('[data-info]').forEach(function (button) {
  button.addEventListener('click', function () {
    document.getElementById('info-title').textContent = button.dataset.info;
    infoDialog.showModal();
  });
});

// Newsletter demonstration
document.getElementById('email-form').addEventListener('submit', function (event) {
  event.preventDefault();
  const message = document.getElementById('email-message');
  message.textContent = 'Thank you! This is a demo; your email has not been sent.';
  message.hidden = false;
  event.currentTarget.reset();
});
