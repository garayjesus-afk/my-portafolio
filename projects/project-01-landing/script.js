'use strict';

const qs = (s, p = document) => p.querySelector(s);

function setYear() {
  const y = qs('#year');
  if (y) y.textContent = String(new Date().getFullYear());
}

function setupHeaderScroll() {
  const header = qs('#header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 8) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function setupNav() {
  const toggle = qs('#navToggle');
  const menu = qs('#navMenu');
  if (!toggle || !menu) return;

  const close = () => {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav')) close();
  });
}

function setupToTop() {
  const btn = qs('#toTop');
  if (!btn) return;

  const onScroll = () => {
    if (window.scrollY > 750) btn.classList.add('show');
    else btn.classList.remove('show');
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  onScroll();
}

function setupReveal() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });

  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}

/* CTA email validation */
function setupCtaForm() {
  const form = qs('#ctaForm');
  const input = qs('#ctaEmail');
  const msg = qs('#ctaMsg');
  if (!form || !input || !msg) return;

  const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = input.value.trim();

    if (!isValidEmail(value)) {
      msg.textContent = 'Please enter a valid email address.';
      msg.style.color = '#ffb4b4';
      return;
    }

    msg.textContent = '✅ Thanks! You’re on the list.';
    msg.style.color = '#bfffd6';
    form.reset();
  });
}

(function init() {
  setYear();
  setupHeaderScroll();
  setupNav();
  setupToTop();
  setupReveal();
  setupCtaForm();
})();