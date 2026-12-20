// Gentle motion: sections drift into view, cards lean slightly towards the pointer,
// and the header settles a soft shadow once the page scrolls. Nothing here is needed
// for the site to work, and all of it stays off when reduced motion is preferred.
(() => {
  'use strict';
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.top');

  // Header shadow after scrolling a little.
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (calm.matches || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('motion');

  // Sections and cards rise softly into place the first time they are seen.
  const groups = [
    '.paths-head', '.path', '.how h2', '.arches li', '.control', '.ready',
    '.page-sec > h2:not(.visually-hidden)', '.page-sec > .sec-lead', '.split .lead', '.value', '.prevent li',
    '.cta-band', '.empty', '.preview-note', '.docs .doc'
  ];
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      seen.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  function watch(root) {
    groups.forEach((sel) => {
      root.querySelectorAll(sel).forEach((el, i) => {
        if (el.classList.contains('reveal')) return;
        el.classList.add('reveal');
        // Siblings arrive one after another, never more than half a second apart.
        const sibs = el.parentElement ? [...el.parentElement.children].filter((c) => c.matches(sel)) : [];
        el.style.setProperty('--d', Math.min(sibs.indexOf(el), 5) * 90 + 'ms');
        seen.observe(el);
      });
    });
  }
  watch(document);

  // Policy cards are added later from js/policies.js.
  const docs = document.getElementById('docs');
  if (docs) new MutationObserver(() => watch(docs)).observe(docs, { childList: true });

  // A slight lean towards the pointer, plus a soft light that follows it (mouse only).
  const tilt = '.path, .value, .doc:not(.ghost .doc), .arches li';
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const card = e.target.closest && e.target.closest(tilt);
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const max = card.classList.contains('path') ? 2.2 : 3;
    card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
    card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    card.style.setProperty('--ry', ((x - 0.5) * max).toFixed(2) + 'deg');
    card.style.setProperty('--rx', ((0.5 - y) * max).toFixed(2) + 'deg');
  }, { passive: true });
  document.addEventListener('pointerout', (e) => {
    const card = e.target.closest && e.target.closest(tilt);
    if (!card || card.contains(e.relatedTarget)) return;
    card.style.removeProperty('--rx');
    card.style.removeProperty('--ry');
  });

  // The soft shapes behind the hero drift a touch with the pointer.
  const hero = document.querySelector('.hero');
  if (hero) {
    let frame = 0;
    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = hero.getBoundingClientRect();
        hero.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        hero.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
    }, { passive: true });
  }
})();
