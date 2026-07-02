/* ============================================
   AZARA — Main JavaScript
   js/main.js
   ============================================ */

'use strict';

/* ════════════════════════════════
   NAV — scroll state
════════════════════════════════ */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });


/* ════════════════════════════════
   HAMBURGER MENU
════════════════════════════════ */
const menuToggle  = document.getElementById('menuToggle');
const menuOverlay = document.getElementById('menuOverlay');
const menuClose   = document.getElementById('menuClose');
const menuLinks   = document.querySelectorAll('.menu-link');

function openMenu() {
  menuOverlay.classList.add('open');
  menuOverlay.setAttribute('aria-hidden', 'false');
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  menuOverlay.classList.remove('open');
  menuOverlay.setAttribute('aria-hidden', 'true');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.classList.remove('active');
  document.body.style.overflow = '';
}

menuToggle.addEventListener('click', openMenu);
menuClose.addEventListener('click', closeMenu);

menuLinks.forEach(link => {
  link.addEventListener('click', closeMenu);
});

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenu();
});


/* ════════════════════════════════
   SCROLL REVEAL
════════════════════════════════ */
const revealEls = document.querySelectorAll(
  '.reveal-up, .reveal-left, .reveal-right'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -48px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));


/* ════════════════════════════════
   BOTTOM NAV — active state
════════════════════════════════ */
const bottomNavItems = document.querySelectorAll('.bottom-nav__item');
const sections = document.querySelectorAll('section[id]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      bottomNavItems.forEach(item => {
        item.classList.toggle(
          'active',
          item.getAttribute('href') === `#${id}`
        );
      });
    }
  });
}, {
  threshold: 0.4
});

sections.forEach(s => sectionObserver.observe(s));


/* ════════════════════════════════
   FAQ — smooth open/close
════════════════════════════════ */
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  item.addEventListener('toggle', () => {
    // Close all other open items
    if (item.open) {
      faqItems.forEach(other => {
        if (other !== item && other.open) other.removeAttribute('open');
      });
    }
  });
});


/* ════════════════════════════════
   WHATSAPP FORM SUBMISSION
════════════════════════════════ */
const submitBtn = document.getElementById('submitBtn');
const WHATSAPP_NUMBER = '2348000000000'; // ← Replace with real number

submitBtn.addEventListener('click', () => {
  const name       = document.getElementById('fname').value.trim();
  const phone      = document.getElementById('fphone').value.trim();
  const email      = document.getElementById('femail').value.trim();
  const collection = document.getElementById('fcollection').value;
  const message    = document.getElementById('fmessage').value.trim();

  // Basic validation
  if (!name || !phone || !email || !collection || !message) {
    showFormError('Please fill in all fields before sending.');
    return;
  }

  if (!isValidEmail(email)) {
    showFormError('Please enter a valid email address.');
    return;
  }

  const text =
    `*New AZARA Enquiry*\n\n` +
    `*Name:* ${name}\n` +
    `*Phone:* ${phone}\n` +
    `*Email:* ${email}\n` +
    `*Collection:* ${collection}\n\n` +
    `*Message:*\n${message}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener');
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFormError(msg) {
  // Remove any existing error
  const existing = document.querySelector('.form-error');
  if (existing) existing.remove();

  const err = document.createElement('p');
  err.className = 'form-error';
  err.textContent = msg;
  err.style.cssText = `
    color: var(--orange);
    font-size: var(--text-xs);
    letter-spacing: 0.08em;
    margin-top: -8px;
    text-align: center;
  `;

  submitBtn.insertAdjacentElement('beforebegin', err);

  setTimeout(() => err.remove(), 4000);
}


/* ════════════════════════════════
   SMOOTH SCROLL — offset for nav
════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();

    const navHeight = nav.offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});