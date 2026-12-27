(() => {
  const config = window.PORTFOLIO_CONFIG || {};
  const isPlaceholder = value => !value || /YOUR_|example\.com/i.test(value);
  document.querySelectorAll('[data-link]').forEach(link => {
    const type = link.dataset.link;
    const value = config[type];
    if (type === 'email') {
      if (isPlaceholder(value)) { link.href = '#contact'; link.addEventListener('click', e => { e.preventDefault(); alert('Add your email address in config.js to activate this link.'); }); }
      else link.href = `mailto:${value}`;
    } else if (isPlaceholder(value)) {
      link.href = '#contact';
      link.addEventListener('click', e => { e.preventDefault(); alert(`Add your ${type} URL in config.js to activate this link.`); });
    } else link.href = value;
  });
  const resume = document.getElementById('resume-link');
  if (config.resume && resume) { resume.href = config.resume; resume.textContent = 'View résumé ↗'; }
  document.getElementById('year').textContent = new Date().getFullYear();
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.desktop-nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation');
  }));
  if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible')); return; }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();
