const filters = [...document.querySelectorAll('[data-filter]')];
const projects = [...document.querySelectorAll('[data-category]')];
const count = document.querySelector('#photo-count');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => {
    const selected = filter === button;
    filter.classList.toggle('active', selected);
    filter.setAttribute('aria-pressed', String(selected));
  });
  projects.forEach(project => {
    project.hidden = button.dataset.filter !== 'all' && project.dataset.category !== button.dataset.filter;
  });
  count.textContent = projects.filter(project => !project.hidden).length;
}));

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); menuButton.focus(); }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header')) closeMenu();
});

const sectionLinks = [...nav.querySelectorAll('a'), document.querySelector('.contact-link')];
const sections = [...new Set(sectionLinks.map(link => document.querySelector(link.hash)))];
let navigationFrame = null;
function updateNavigation() {
  const offset = document.querySelector('.header').getBoundingClientRect().height + 30;
  let current = sections[0];
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= offset) current = section;
  });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = sections.at(-1);
  sectionLinks.forEach(link => {
    if (link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  navigationFrame = null;
}
window.addEventListener('scroll', () => {
  if (navigationFrame === null) navigationFrame = requestAnimationFrame(updateNavigation);
}, { passive: true });
window.addEventListener('resize', () => {
  if (window.innerWidth > 760) closeMenu();
  updateNavigation();
});
updateNavigation();

const lightbox = document.querySelector('.lightbox');
const expandedImage = lightbox.querySelector('img');
let galleryItems = [];
let currentIndex = 0;
function showImage(index) {
  currentIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentIndex];
  expandedImage.src = item.dataset.image;
  expandedImage.alt = item.querySelector('img').alt;
  lightbox.querySelector('.lightbox-bottom p').textContent = item.dataset.caption;
  lightbox.querySelector('.lightbox-count').textContent = `${currentIndex + 1} / ${galleryItems.length}`;
}
document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
  galleryItems = projects.filter(project => !project.hidden).map(project => project.querySelector('[data-image]'));
  const index = galleryItems.findIndex(item => item.dataset.image === button.dataset.image);
  if (index === -1) { galleryItems = [button, ...galleryItems]; showImage(0); }
  else showImage(index);
  lightbox.showModal();
}));
lightbox.querySelector('.close-lightbox').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showImage(currentIndex - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showImage(currentIndex + 1));
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); showImage(currentIndex - 1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); showImage(currentIndex + 1); }
});
lightbox.addEventListener('click', event => {
  if (event.target === lightbox || event.target.classList.contains('lightbox-stage')) lightbox.close();
});
let touchStart = null;
expandedImage.addEventListener('touchstart', event => { touchStart = event.changedTouches[0].clientX; }, { passive: true });
expandedImage.addEventListener('touchend', event => {
  if (touchStart === null) return;
  const distance = event.changedTouches[0].clientX - touchStart;
  if (Math.abs(distance) > 60) showImage(currentIndex + (distance < 0 ? 1 : -1));
  touchStart = null;
}, { passive: true });

document.querySelector('#year').textContent = new Date().getFullYear();
