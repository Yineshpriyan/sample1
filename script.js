// Smoothly update year
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scroll enhancement for same-page links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#' || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Lightweight Formspree handling
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.textContent = 'Sending…';
    const data = new FormData(form);
    try {
      const res = await fetch(form.action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } });
      if (res.ok) {
        statusEl.textContent = 'Thanks! I will get back to you soon.';
        statusEl.style.color = 'var(--green)';
        form.reset();
      } else {
        const out = await res.json().catch(() => ({}));
        statusEl.textContent = out?.errors?.[0]?.message || 'There was an error sending your message.';
        statusEl.style.color = 'var(--red)';
      }
    } catch (err) {
      statusEl.textContent = 'Network error. Please try again later.';
      statusEl.style.color = 'var(--red)';
    }
  });
}


