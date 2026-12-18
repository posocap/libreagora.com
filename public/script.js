// ── Nav: add 'scrolled' class on scroll ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Mobile nav toggle ──
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});
// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── Scroll-reveal ──
const revealEls = document.querySelectorAll('.reveal');
const observer  = new IntersectionObserver(
  (entries) => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  }),
  { threshold: 0.12 }
);
revealEls.forEach(el => observer.observe(el));

// ── Contact form via Formspree (or mailto fallback) ──
const form       = document.getElementById('contactForm');
const submitBtn  = document.getElementById('submitBtn');
const successMsg = document.getElementById('formSuccess');
const errorMsg   = document.getElementById('formError');

if (form) {
// Use the data-formspree-action attribute when a real Formspree ID has been
// configured; otherwise the form falls back to its mailto: action naturally.
const formspreeUrl = form.dataset.formspreeAction || '';

form.addEventListener('submit', async (e) => {
  if (!formspreeUrl) {
    // No Formspree endpoint configured — let the mailto: action handle it.
    return;
  }

  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';
  successMsg.style.display = 'none';
  errorMsg.style.display   = 'none';

  const data = new FormData(form);

  try {
    const res = await fetch(formspreeUrl, {
      method:  'POST',
      body:    data,
      headers: { 'Accept': 'application/json' }
    });

    if (res.ok) {
      form.reset();
      successMsg.style.display = 'block';
    } else {
      const json = await res.json().catch(() => ({}));
      errorMsg.textContent = json.error || 'Something went wrong. Please try again or email us directly.';
      errorMsg.style.display = 'block';
    }
  } catch {
    errorMsg.textContent = 'Network error. Please check your connection and try again.';
    errorMsg.style.display = 'block';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
  }
});
}
