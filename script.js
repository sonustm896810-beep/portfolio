/* ==========================================================================
   PORTFOLIO INTERACTIVITY & ANIMATIONS - SONU KUMAR
   Features: Scroll Reveal, Progress Bar, 3D Card Tilt, Mobile Menu
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const progressBar = document.querySelector('.scroll-progress-bar');
  const menuToggleBtn = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const heroCard = document.querySelector('.hero-portrait-card');

  // --- 1. Top Reading Scroll Progress Bar ---
  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const progress = (window.scrollY / totalHeight) * 100;
      if (progressBar) {
        progressBar.style.width = `${progress}%`;
      }
    }
  });

  // --- 2. Scroll Reveal Intersection Observer ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- 3. 3D Tilt Effect on Hero Card ---
  if (heroCard && window.innerWidth > 992) {
    const heroWrapper = document.querySelector('.hero-image-wrapper');
    if (heroWrapper) {
      heroWrapper.addEventListener('mousemove', (e) => {
        const rect = heroCard.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const tiltX = (y / (rect.height / 2)) * -8;
        const tiltY = (x / (rect.width / 2)) * 8;
        heroCard.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      });

      heroWrapper.addEventListener('mouseleave', () => {
        heroCard.style.transform = `rotateX(0deg) rotateY(0deg)`;
      });
    }
  }

  // --- 4. Mobile Navigation Drawer Toggle ---
  if (menuToggleBtn && navLinks) {
    menuToggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = menuToggleBtn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });

    // Close menu when clicking any nav link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuToggleBtn.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-xmark');
        }
      });
    });
  }

  // --- 5. Smooth Scroll Behavior ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});
