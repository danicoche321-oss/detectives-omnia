// NAV scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Burger menu
const burger = document.getElementById('burger');
const navMobile = document.getElementById('navMobile');
burger.addEventListener('click', () => navMobile.classList.toggle('open'));
navMobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navMobile.classList.remove('open')));

// Service tabs
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  });
});

// FAQ accordion
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const ans = item.querySelector('.faq-a');
    const isOpen = ans.classList.contains('open');
    document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
    document.querySelectorAll('.faq-q').forEach(b => b.classList.remove('open'));
    if (!isOpen) {
      ans.classList.add('open');
      btn.classList.add('open');
    }
  });
});

// Scroll reveal
const reveals = document.querySelectorAll('.srv-card, .review-card, .process-step, .val, .about-card-main, .contact-item, .faq-item');
reveals.forEach(el => el.classList.add('reveal'));
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// Contact form
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = '✓ Consulta enviada — le contactaremos pronto';
    btn.style.background = 'linear-gradient(135deg, #2d8a50, #3aaa65)';
    btn.disabled = true;
  });
}

// Animated counters in hero
function animateCounters() {
  document.querySelectorAll('.stat strong').forEach(el => {
    const end = el.textContent;
    const num = parseFloat(end);
    if (isNaN(num)) return;
    const suffix = end.replace(/[\d.]/g, '');
    let start = 0;
    const duration = 1500;
    const step = num / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, num);
      el.textContent = (Number.isInteger(num) ? Math.floor(start) : start.toFixed(0)) + suffix;
      if (start >= num) clearInterval(timer);
    }, 16);
  });
}
// Trigger counters when hero is visible (immediate on load)
setTimeout(animateCounters, 600);
