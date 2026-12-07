{
  const root = document.documentElement;
  const toggle = document.querySelector('.theme');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const next = current === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  document.querySelectorAll('.btn-abs').forEach((button) => {
    button.addEventListener('click', () => {
      const panel = button.closest('.body').querySelector('.abs');
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('open', open);
    });
  });
}
