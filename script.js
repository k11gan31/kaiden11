(() => {
  const audio = document.getElementById('bgMusic');
  const musicBtn = document.getElementById('musicBtn');
  const toggleMusic = async () => {
    if (!audio || !musicBtn) return;
    if (audio.paused) {
      audio.volume = 0.28;
      try { await audio.play(); musicBtn.classList.add('playing'); musicBtn.setAttribute('aria-label','Выключить музыку'); }
      catch (_) { musicBtn.classList.remove('playing'); }
    } else {
      audio.pause(); musicBtn.classList.remove('playing'); musicBtn.setAttribute('aria-label','Включить музыку');
    }
  };
  musicBtn?.addEventListener('click', toggleMusic);

  const destinations = [...document.querySelectorAll('.destination')];
  destinations.forEach(link => link.addEventListener('click', () => {
    destinations.forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  }));

  const navLinks = [...document.querySelectorAll('.ch-btn, .top-nav a')];
  const sections = [...document.querySelectorAll('.chapter[id], .arsenal-strip[id]')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
        destinations.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
      });
    }, { rootMargin: '-25% 0px -60% 0px' });
    sections.forEach(section => observer.observe(section));
  }

  const topBtn = document.getElementById('btnTop');
  topBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Gentle reveal for chapter content; content remains visible when motion is reduced.
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); reveal.unobserve(entry.target); }
    }), { threshold: 0.08 });
    document.querySelectorAll('.chapter, .ars-card, .sk').forEach(el => reveal.observe(el));
  }
})();
