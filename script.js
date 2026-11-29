const filters = document.querySelector('.filters');
const buttons = [...filters.querySelectorAll('button[data-filter]')];
const projects = [...document.querySelectorAll('[data-topic]')];
const status = document.querySelector('#filter-status');

filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }

  const topic = selected.dataset.filter;
  let visibleCount = 0;
  for (const project of projects) {
    const visible = topic === 'all' || project.dataset.topic === topic;
    project.hidden = !visible;
    visibleCount += Number(visible);
  }

  const noun = visibleCount === 1 ? 'project' : 'projects';
  status.textContent = `${visibleCount} ${noun} shown.`;
});

filters.hidden = false;
