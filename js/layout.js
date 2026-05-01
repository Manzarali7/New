
// Shared Layout JS

// Global so inline onclick="toggleMenu()" works on every page
window.toggleMenu = function () {
  const nav = document.querySelector('.nav-links');
  if (!nav) return;
  const isOpen = nav.classList.toggle('active');
  document.body.classList.toggle('menu-open', isOpen);
};

document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  // Tag every nav-item that contains a dropdown so CSS can show a chevron
  document.querySelectorAll('.nav-item').forEach(item => {
    if (item.querySelector('.dropdown')) item.classList.add('has-dropdown');
  });

  // Mobile Menu Toggle — also handles body.menu-open for the backdrop
  if (toggleBtn && navLinks && !toggleBtn.hasAttribute('onclick')) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle('active');
      document.body.classList.toggle('menu-open', isOpen);
    });
  }

  // Mobile Dropdowns: tap the parent item to expand/collapse, but never block real link clicks
  document.querySelectorAll('.nav-item.has-dropdown, .nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
      if (window.innerWidth > 900) return;
      if (!this.querySelector('.dropdown')) return;
      // If the user actually clicked a real submenu link, let it navigate
      if (e.target.closest('.dropdown a')) return;
      // Parent <a href="#"> is just a label on mobile — toggle, don't navigate
      if (e.target.closest('a[href="#"]')) e.preventDefault();
      this.classList.toggle('open');
    });
  });

  // Close menu on outside click (when open on mobile)
  document.addEventListener('click', (e) => {
    if (!navLinks || !navLinks.classList.contains('active')) return;
    if (e.target.closest('.nav-links') || e.target.closest('.mobile-toggle')) return;
    navLinks.classList.remove('active');
    document.body.classList.remove('menu-open');
  });

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks && navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      document.body.classList.remove('menu-open');
    }
  });

  // Close menu when an actual nav link is followed
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
      if (a.getAttribute('href') === '#') return;
      if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        document.body.classList.remove('menu-open');
      }
    });
  });

  // Reveal animations on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.classList.add('active'); // Support both 'visible' and 'active' classes
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in, .reveal').forEach(el => observer.observe(el));
});
