/* ============================================================
   She Can Foundation — JavaScript
   Features: Dark Mode, Scroll Reveal, Navbar Shrink
   ============================================================ */

// === Dark Mode Toggle ===
const toggle = document.getElementById('darkToggle');
const body   = document.body;

// Load saved preference
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
  toggle.querySelector('.toggle-icon').textContent = '☀️';
}

toggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  toggle.querySelector('.toggle-icon').textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// === Scroll Reveal ===
const revealElements = document.querySelectorAll(
  '.about-grid, .pillar-card, .join-text, .about-quote-block, .about-stats'
);

revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 100);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => observer.observe(el));

// === Navbar shrink on scroll ===
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.style.padding = '12px 5%';
    navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.08)';
  } else {
    navbar.style.padding = '20px 5%';
    navbar.style.boxShadow = 'none';
  }
});

// === Smooth active nav highlight ===
const sections = document.querySelectorAll('section[id], header[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--accent)';
        }
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => sectionObserver.observe(s));

// === Pillar card hover sparkle effect ===
document.querySelectorAll('.pillar-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.querySelector('.pillar-icon').animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.25) rotate(-8deg)' }, { transform: 'scale(1)' }],
      { duration: 400, easing: 'ease-in-out' }
    );
  });
});
