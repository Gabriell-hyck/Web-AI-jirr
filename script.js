const projects = [
  {
    title: 'Cinematic Landing Page',
    description:
      'High-impact landing page with motion, parallax, and optimized performance.',
    tags: ['React', 'Framer Motion', 'Performance'],
  },
  {
    title: 'Design System Toolkit',
    description:
      'Reusable components and tokens powering a consistent product experience.',
    tags: ['Design Systems', 'Tokens', 'Accessibility'],
  },
  {
    title: 'Interactive Data Story',
    description:
      'Scroll-driven, story-focused visualizations that make complex data intuitive.',
    tags: ['D3.js', 'Storytelling', 'UX'],
  },
];

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  grid.innerHTML = projects
    .map(
      (project) => `
      <article class="card">
        <h3 class="card-title">${project.title}</h3>
        <p>${project.description}</p>
        <div class="card-tags">
          ${project.tags
            .map((tag) => `<span class="tag">${tag}</span>`)
            .join('')}
        </div>
      </article>
    `,
    )
    .join('');
}

function setYear() {
  const yearEl = document.getElementById('year');
  if (!yearEl) return;
  yearEl.textContent = new Date().getFullYear().toString();
}

window.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  setYear();
});
