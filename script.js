(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('open', open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu?.setAttribute('aria-expanded', 'false');
    nav?.classList.remove('open');
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      menu?.setAttribute('aria-expanded', 'false');
      nav?.classList.remove('open');
    }
  });
  document.querySelectorAll('svg.icon').forEach(icon => icon.setAttribute('aria-hidden', 'true'));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: .1 });
    document.querySelectorAll('[data-reveal]').forEach((section, index) => {
      section.classList.add('reveal-ready');
      section.style.transitionDelay = `${Math.min(index, 2) * 80}ms`;
      observer.observe(section);
    });
    document.querySelectorAll('.pillar-card,.service-card,.team-badge,.gallery-card').forEach(card => {
      const icon = card.querySelector('.icon');
      card.addEventListener('mouseenter', () => icon?.animate([
        { transform: 'translateY(0) scale(1) rotate(0)' },
        { transform: 'translateY(-3px) scale(1.12) rotate(-6deg)' },
        { transform: 'translateY(0) scale(1) rotate(0)' }
      ], { duration: 700, easing: 'cubic-bezier(.22,.61,.36,1)' }));
    });
    const allowTilt = matchMedia('(any-hover:hover) and (any-pointer:fine) and (prefers-reduced-motion:no-preference)');
    const revealCards = new IntersectionObserver(entries => {
      const counts = new Map();
      for (const {target: card, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        const group = card.parentElement;
        const order = counts.get(group) || 0;
        counts.set(group, order + 1);
        card.style.setProperty('--delay', Math.min(order, 5) * 95 + 'ms');
        card.classList.add('card-enter');
        revealCards.unobserve(card);
      }
    }, {threshold: .08});
    document.querySelectorAll('.pillar-card,.service-card,.gallery-card').forEach(card => {
      revealCards.observe(card);
      card.addEventListener('pointermove', event => {
        if (!allowTilt.matches || event.pointerType === 'touch') return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.rotate = Math.hypot(x,y) ? (-y) + ' ' + x + ' 0 ' + Math.hypot(x,y)*10 + 'deg' : 'none';
      });
      const reset = () => card.style.removeProperty('rotate');
      card.addEventListener('pointerleave', reset);
      card.addEventListener('pointercancel', reset);
      allowTilt.addEventListener('change', reset);
    });
    import('https://cdn.jsdelivr.net/npm/motion@11/+esm').then(({ animate }) => {
      document.querySelectorAll('.icon-heart').forEach(icon => animate(icon, { scale: [1, 1.08, 1] }, { duration: 2.8, repeat: Infinity, easing: 'ease-in-out' }));
    }).catch(() => {});
  }
  const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    nav?.querySelectorAll('a').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
  }), { rootMargin: '-20% 0px -55% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));
})();
