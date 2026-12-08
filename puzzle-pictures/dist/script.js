const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => {
    const selected = filter === button;
    filter.classList.toggle('active', selected);
    filter.setAttribute('aria-pressed', String(selected));
  });
  projects.forEach(project => {
    project.hidden = button.dataset.filter !== 'all' && project.dataset.category !== button.dataset.filter;
  });
}));
const lightbox = document.querySelector('.lightbox');
const expandedImage = lightbox.querySelector('img');
document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
  expandedImage.src = button.dataset.image;
  expandedImage.alt = button.querySelector('img')?.alt || 'Modelos nos bastidores do Fancy Africa';
  lightbox.querySelector('p').textContent = button.dataset.caption;
  lightbox.showModal();
}));
lightbox.querySelector('.close-lightbox').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
document.querySelector('#year').textContent = new Date().getFullYear();
