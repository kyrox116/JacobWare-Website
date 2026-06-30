/* ===========================
   JACOB-WARE — SHARED SCRIPTS
   =========================== */

// === Custom Cursor ===
(function initCursor() {
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  document.body.appendChild(ring);
  document.body.appendChild(dot);

  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function animateRing() {
    const speed = 0.15;
    ringX += (mouseX - ringX) * speed;
    ringY += (mouseY - ringY) * speed;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = 'a, button, .btn, .faq-item__question, .navbar__hamburger, .product-card, .status-card, .feature-card, .pricing-card, .faq-item, .timeline-card, .refund-card';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) ring.classList.add('hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) ring.classList.remove('hover');
  });

  document.addEventListener('mousedown', () => ring.classList.add('click'));
  document.addEventListener('mouseup', () => ring.classList.remove('click'));

  document.addEventListener('mouseleave', () => {
    ring.style.opacity = '0';
    dot.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    ring.style.opacity = '1';
    dot.style.opacity = '1';
  });
})();

// === Particles ===
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 15) + 's';
    p.style.animationDelay = Math.random() * 10 + 's';
    p.style.width = (1 + Math.random() * 2) + 'px';
    p.style.height = p.style.width;
    p.style.opacity = (0.1 + Math.random() * 0.3);
    container.appendChild(p);
  }
})();

// === Scroll Reveal ===
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
revealElements.forEach(el => revealObserver.observe(el));

// === Navbar Scroll Effect ===
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  if (window.scrollY > 100) {
    navbar.style.background = 'rgba(8, 8, 8, 0.95)';
    navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.7)';
  } else {
    navbar.style.background = 'rgba(12, 12, 12, 0.85)';
    navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.5)';
  }
});

// === Mobile Menu ===
function toggleMenu() {
  const links = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  if (links) links.classList.toggle('open');
  if (hamburger) hamburger.classList.toggle('active');
}

document.querySelectorAll('.navbar__link').forEach(link => {
  link.addEventListener('click', () => {
    const links = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');
    if (links) links.classList.remove('open');
    if (hamburger) hamburger.classList.remove('active');
  });
});

// === FAQ Toggle ===
function toggleFaq(el) {
  const item = el.parentElement;
  const wasActive = item.classList.contains('active');
  document.querySelectorAll('.faq-item').forEach(faq => faq.classList.remove('active'));
  if (!wasActive) item.classList.add('active');
}
