(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal on scroll
  const rise = document.querySelectorAll('.rise');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    rise.forEach((el) => io.observe(el));
  } else rise.forEach((el) => el.classList.add('in'));

  // Silent loops play only while on screen (and never with reduced motion)
  if (!still && 'IntersectionObserver' in window) {
    const vo = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }), { threshold: 0.35 });
    document.querySelectorAll('video[data-auto]').forEach((v) => vo.observe(v));
  }

  // Screening room: one film at a time, with sound
  const films = [...document.querySelectorAll('.film-screen video')];
  document.querySelectorAll('.film-screen .play').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.parentElement.querySelector('video');
      films.forEach((o) => { if (o !== v) o.pause(); });
      v.controls = true;
      btn.parentElement.classList.add('playing');
      v.play();
      v.focus();
    });
  });

  // Film strip arrows
  const track = document.querySelector('.strip-track');
  document.querySelectorAll('.strip-ctrl button').forEach((b) => {
    b.addEventListener('click', () => {
      const cell = track.querySelector('.cell');
      track.scrollBy({ left: +b.dataset.dir * (cell.offsetWidth + 10) * 1.5, behavior: still ? 'auto' : 'smooth' });
    });
  });

  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
