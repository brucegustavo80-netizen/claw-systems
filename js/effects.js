/* ============================================================
   CLAW SYSTEMS — Effects & Interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initTypingEffect();
  initRevealAnimations();
  initSmoothScroll();
  initMobileNav();
  initNavScroll();
});

/* --- Terminal Typing Effect --- */
function initTypingEffect() {
  const el = document.querySelector('.typed-text');
  if (!el) return;

  const text = el.getAttribute('data-text') || el.textContent;
  el.textContent = '';
  el.style.borderRightColor = 'var(--terminal-green)';

  let i = 0;
  const speed = 45;

  function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed + Math.random() * 30);
    } else {
      // Blink cursor a few times then hide
      setTimeout(() => {
        el.classList.add('done');
      }, 2000);
    }
  }

  // Start after a short delay
  setTimeout(type, 600);
}

/* --- Scroll Reveal Animations --- */
function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* --- Smooth Scroll for Anchor Links --- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navHeight = document.querySelector('.nav')?.offsetHeight || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
      window.scrollTo({ top, behavior: 'smooth' });

      // Close mobile nav if open
      const navLinks = document.querySelector('.nav-links');
      const toggle = document.querySelector('.nav-toggle');
      if (navLinks?.classList.contains('open')) {
        navLinks.classList.remove('open');
        toggle?.classList.remove('open');
      }
    });
  });
}

/* --- Mobile Navigation --- */
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
      toggle.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });
}

/* --- Nav Shadow on Scroll --- */
function initNavScroll() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        if (window.scrollY > 20) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
        ticking = false;
      });
      ticking = true;
    }
  });
}
