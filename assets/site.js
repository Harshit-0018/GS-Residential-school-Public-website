document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-navigation');

function setMenu(open) {
  menuButton?.setAttribute('aria-expanded', String(open));
  navigation?.classList.toggle('is-open', open);
}

menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
navigation?.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('pointerdown', (event) => {
  if (!event.target.closest('.navigation, .menu-toggle')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

function openLinkedDetails() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
openLinkedDetails();
window.addEventListener('hashchange', openLinkedDetails);

const filters = [...document.querySelectorAll('[data-category-filter]')];
const figures = [...document.querySelectorAll('.gallery-item')];
const galleryStatus = document.querySelector('[data-gallery-status]');

for (const button of filters) {
  button.addEventListener('click', () => {
    const category = button.dataset.categoryFilter;
    for (const filter of filters) filter.setAttribute('aria-pressed', String(filter === button));
    for (const figure of figures) figure.hidden = category !== 'All photos' && figure.dataset.category !== category;
    const count = figures.filter((figure) => !figure.hidden).length;
    galleryStatus.textContent = count + (count === 1 ? ' photo shown' : ' photos shown');
  });
}

const lightbox = document.querySelector('.lightbox');
if (lightbox?.showModal) {
  const image = lightbox.querySelector('img');
  const caption = lightbox.querySelector('.lightbox-controls p');
  let visiblePhotos = [];
  let currentIndex = 0;
  let opener;

  function showPhoto(index) {
    currentIndex = (index + visiblePhotos.length) % visiblePhotos.length;
    const link = visiblePhotos[currentIndex];
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = link.dataset.caption + ' (' + (currentIndex + 1) + ' of ' + visiblePhotos.length + ')';
  }

  for (const link of document.querySelectorAll('[data-photo]')) {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      visiblePhotos = figures.filter((figure) => !figure.hidden).map((figure) => figure.querySelector('[data-photo]'));
      showPhoto(visiblePhotos.indexOf(link));
      lightbox.showModal();
    });
  }

  lightbox.querySelector('[data-close]').addEventListener('click', () => lightbox.close());
  lightbox.querySelector('[data-previous]').addEventListener('click', () => showPhoto(currentIndex - 1));
  lightbox.querySelector('[data-next]').addEventListener('click', () => showPhoto(currentIndex + 1));
  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showPhoto(currentIndex - 1);
    if (event.key === 'ArrowRight') showPhoto(currentIndex + 1);
  });
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('close', () => opener?.focus());
}

const emailForm = document.querySelector('[data-email-form]');
emailForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const values = new FormData(emailForm);
  const subject = encodeURIComponent('Admission enquiry — ' + values.get('class'));
  const body = encodeURIComponent([
    'Parent or guardian: ' + values.get('parent'),
    'Email: ' + values.get('email'),
    'Phone: ' + (values.get('phone') || '—'),
    'Class of interest: ' + values.get('class'),
    '',
    values.get('question'),
  ].join('\r\n'));
  const status = emailForm.querySelector('.form-status');
  status.hidden = false;
  status.textContent = 'Send the draft from your email app. You can also email ' + emailForm.dataset.email + ' directly.';
  window.location.href = 'mailto:' + emailForm.dataset.email + '?subject=' + subject + '&body=' + body;
});
const slider = document.querySelector('.slider');
if (slider) {
  const images = [...document.querySelectorAll('.hero-image img')];
  const captions = ['School parade', 'Sports on the field', 'On the school stage'];
  const [previous, next, rotation] = slider.querySelectorAll('button');
  const caption = slider.querySelector('span');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let rotating = !reducedMotion.matches;
  let current = 0;
  let timer;

  function changePhoto(step, announce = false) {
    current = (current + step + images.length) % images.length;
    images.forEach((image, index) => {
      image.hidden = index !== current;
    });
    caption.setAttribute('aria-live', announce ? 'polite' : 'off');
    caption.textContent = captions[current];
  }

  function scheduleRotation() {
    clearInterval(timer);
    rotation.textContent = rotating ? 'Pause' : 'Play';
    rotation.setAttribute('aria-label', rotating ? 'Pause automatic photo rotation' : 'Play automatic photo rotation');
    if (rotating && !document.hidden) {
      timer = setInterval(() => changePhoto(1), 6000);
    }
  }

  previous.addEventListener('click', () => {
    changePhoto(-1, true);
    scheduleRotation();
  });
  next.addEventListener('click', () => {
    changePhoto(1, true);
    scheduleRotation();
  });
  rotation.addEventListener('click', () => {
    rotating = !rotating;
    scheduleRotation();
  });
  reducedMotion.addEventListener('change', () => {
    rotating = !reducedMotion.matches;
    scheduleRotation();
  });
  document.addEventListener('visibilitychange', scheduleRotation);
  scheduleRotation();
  slider.hidden = false;
}
