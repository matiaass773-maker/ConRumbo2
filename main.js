// Único lugar para cambiar el link de WhatsApp de toda la página.
const WHATSAPP_URL = 'https://wa.link/kaf8vt';

(function () {
  // 1. Todos los botones [data-wa] apuntan a WHATSAPP_URL.
  //    data-wa-text agrega un mensaje prearmado solo si el link es wa.me / api.whatsapp.com
  //    (los links de wa.link ya traen su propio mensaje).
  const supportsText = /wa\.me|api\.whatsapp\.com/.test(WHATSAPP_URL);
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    let url = WHATSAPP_URL;
    const text = a.getAttribute('data-wa-text');
    if (text && supportsText) {
      url += (url.includes('?') ? '&' : '?') + 'text=' + encodeURIComponent(text);
    }
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // 2. Navbar: menú mobile y enlace activo según la sección visible.
  (function () {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('site-nav');
    if (!header || !toggle || !nav) return;
    const desktop = window.matchMedia('(min-width: 1080px)');

    function setOpen(open) {
      header.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (header.classList.contains('nav-open') && !header.contains(e.target)) setOpen(false);
    });
    desktop.addEventListener('change', function () { setOpen(false); });

    // Enlace activo
    const links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    const sections = links
      .map(function (a) { return document.querySelector(a.getAttribute('href')); })
      .filter(Boolean);
    if (!('IntersectionObserver' in window) || !sections.length) return;
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          const active = a.getAttribute('href') === '#' + entry.target.id;
          a.classList.toggle('is-active', active);
          if (active) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  })();

  // 3. Aparición suave al hacer scroll (desactivada con prefers-reduced-motion).
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
  items.forEach(function (el) { io.observe(el); });
})();
