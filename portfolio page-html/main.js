(function () {
  const docEl = document.documentElement;
  const themeToggleButton = document.getElementById('theme-toggle');
  const backToTopButton = document.getElementById('back-to-top');
  const searchInput = document.getElementById('project-search');
  const filterButtons = Array.from(document.querySelectorAll('.filter-button'));
  const projectsGrid = document.getElementById('projects-grid');

  // Theme: initialize from localStorage or prefers-color-scheme
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  setTheme(initialTheme);

  if (themeToggleButton) {
    themeToggleButton.addEventListener('click', () => {
      const next = docEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }

  function setTheme(theme) {
    docEl.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (themeToggleButton) {
      themeToggleButton.textContent = theme === 'dark' ? '☀️' : '🌙';
      themeToggleButton.setAttribute('aria-pressed', theme === 'dark');
      themeToggleButton.title = 'Toggle theme';
    }
  }

  // Back-to-top visibility
  const onScroll = () => {
    const show = window.scrollY > 300;
    if (backToTopButton) {
      backToTopButton.classList.toggle('show', show);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTopButton) {
    backToTopButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Projects search and filter
  let activeFilter = 'all';
  let searchQuery = '';

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => b.classList.toggle('active', b === btn));
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      applyProjectFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = (e.target.value || '').toLowerCase();
      applyProjectFilters();
    });
  }

  function applyProjectFilters() {
    if (!projectsGrid) return;
    const cards = Array.from(projectsGrid.querySelectorAll('.project-card'));
    cards.forEach((card) => {
      const tags = (card.getAttribute('data-tags') || '').toLowerCase();
      const title = (card.querySelector('.project-title')?.textContent || '').toLowerCase();
      const desc = (card.querySelector('.project-desc')?.textContent || '').toLowerCase();

      const matchesTag = activeFilter === 'all' || tags.split(/\s*,\s*/).includes(activeFilter);
      const matchesSearch = !searchQuery || title.includes(searchQuery) || desc.includes(searchQuery) || tags.includes(searchQuery);

      const visible = matchesTag && matchesSearch;
      card.style.display = visible ? '' : 'none';
    });
  }

  // Initialize filters state
  const defaultActive = filterButtons.find((b) => (b.dataset.filter || '') === 'all');
  if (defaultActive) {
    defaultActive.classList.add('active');
    defaultActive.setAttribute('aria-pressed', 'true');
  }
  applyProjectFilters();
})();