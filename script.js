'use strict';

/* Replace these with your real URLs */
const LINKS = {
  linkedin: '#',
  github: '#',
  resume: '#',
  certMedia: '#',   // link to your certificate PDF/image
  certVerify: '#',  // credential verification URL (if any)
};

/* Add your real projects here */
const PROJECTS = [
  {
    title: 'Responsive Landing Page',
    description: 'A premium, mobile-first landing page with clean layout, reusable sections, and semantic HTML.',
    stack: ['HTML', 'CSS', 'Responsive'],
    demo: 'projects/project-01-landing/index.html',
    repo: '#',
  },
  {
    title: 'To-Do App (Vanilla JS)',
    description: 'Task management app with filters and localStorage persistence.',
    stack: ['JavaScript', 'DOM', 'localStorage'],
    demo: 'projects/project-02-todo/index.html',
    repo: '#',
  },
  {
    title: 'Form Validation Pro',
    description: 'Professional client-side validation with dynamic error and success states.',
    stack: ['JavaScript', 'Validation', 'Regex'],
    demo: 'projects/project-03-form-validation/index.html',
    repo: '#',
  },
];

const qs = (s, p = document) => p.querySelector(s);

function setYear() {
  const y = qs('#year');
  if (y) y.textContent = String(new Date().getFullYear());
}

function safeLink(a) {
  if (!a) return;
  if (a.href.endsWith('#')) {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Replace this URL in script.js (LINKS object).');
    });
  }
}

function setLinks() {
  const linkedin = qs('#linkedinLink');
  const github = qs('#githubLink');
  const resume = qs('#resumeLink');
  const certMedia = qs('#certMediaLink');
  const certVerify = qs('#certVerifyLink');

  linkedin.href = LINKS.linkedin;
  github.href = LINKS.github;
  resume.href = LINKS.resume;
  certMedia.href = LINKS.certMedia;
  certVerify.href = LINKS.certVerify;

  [linkedin, github, resume, certMedia, certVerify].forEach((a) => {
    if (!a) return;
    a.target = '_blank';
    a.rel = 'noopener';
    safeLink(a);
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function renderProjects() {
  const grid = qs('#projectsGrid');
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((p) => `
    <article class="card reveal">
      <h3 class="card__title">${escapeHtml(p.title)}</h3>
      <p class="muted">${escapeHtml(p.description)}</p>
      <p class="muted small"><strong>Stack:</strong> ${p.stack.map(escapeHtml).join(' • ')}</p>
      <div class="actions">
        <a class="btn btn--sm" href="${p.demo}" target="_blank" rel="noopener">Demo</a>
        <a class="btn btn--sm btn--ghost" href="${p.repo}" target="_blank" rel="noopener">Code</a>
      </div>
    </article>
  `).join('');
}

/* Mobile menu */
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
    const a = e.target.closest('a');
    if (a) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav')) close();
  });
}

/* Header shadow on scroll */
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

/* Back to top */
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

/* Professional reveal on scroll */
function setupReveal() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });

  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}

/* Form validation */
function setupForm() {
  const form = qs('#contactForm');
  if (!form) return;

  const name = qs('#name');
  const email = qs('#email');
  const message = qs('#message');

  const errName = qs('#errName');
  const errEmail = qs('#errEmail');
  const errMsg = qs('#errMsg');
  const success = qs('#successMsg');

  const clear = () => {
    errName.textContent = '';
    errEmail.textContent = '';
    errMsg.textContent = '';
    success.textContent = '';
  };

  const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

  const validate = () => {
    clear();
    let ok = true;

    if (name.value.trim().length < 2) {
      errName.textContent = 'Please enter your name (at least 2 characters).';
      ok = false;
    }
    if (!isValidEmail(email.value)) {
      errEmail.textContent = 'Please enter a valid email address.';
      ok = false;
    }

    const msg = message.value.trim();
    if (msg.length < 10) {
      errMsg.textContent = 'Please write a message (at least 10 characters).';
      ok = false;
    } else if (msg.length > 1000) {
      errMsg.textContent = 'Message is too long (max 1000 characters).';
      ok = false;
    }

    return ok;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;

    success.textContent = '✅ Message ready. (We can connect this to email/backend later.)';
    form.reset();
  });

  form.addEventListener('reset', clear);
}

(function init() {
  setYear();
  setLinks();
  renderProjects();
  setupNav();
  setupHeaderScroll();
  setupToTop();
  setupReveal();
  setupForm();
})();