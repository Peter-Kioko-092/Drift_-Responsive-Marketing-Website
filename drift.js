/**
 * drift.js
 * All interactivity for the Drift marketing website.
 * Separated from HTML per project requirements.
 */

'use strict';

// ─────────────────────────────────────────────
// 1. MOBILE NAVIGATION
// ─────────────────────────────────────────────
function initMobileNav() {
  const menuBtn    = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!menuBtn || !mobileMenu) return;

  function openMenu() {
    mobileMenu.classList.remove('hidden');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.querySelector('.icon-open').classList.add('hidden');
    menuBtn.querySelector('.icon-close').classList.remove('hidden');
  }

  function closeMenu() {
    mobileMenu.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.querySelector('.icon-open').classList.remove('hidden');
    menuBtn.querySelector('.icon-close').classList.add('hidden');
  }

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!menuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
      closeMenu();
    }
  });

  // Close on nav link click (mobile)
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}


// ─────────────────────────────────────────────
// 2. PRICING TOGGLE (Monthly / Yearly)
// ─────────────────────────────────────────────
function initPricingToggle() {
  const monthlyBtn   = document.getElementById('monthly-btn');
  const yearlyBtn    = document.getElementById('yearly-btn');
  const priceEls     = document.querySelectorAll('[data-monthly]');
  const periodLabels = document.querySelectorAll('[data-period-label]');

  if (!monthlyBtn || !yearlyBtn) return;

  function setPeriod(period) {
    const isYearly = period === 'yearly';

    // Toggle button active states
    [monthlyBtn, yearlyBtn].forEach(btn => {
      const isActive = btn.id === `${period}-btn`;
      btn.classList.toggle('bg-ash',    isActive);
      btn.classList.toggle('text-paper', isActive);
      btn.classList.toggle('text-mist',  !isActive);
    });

    // Update displayed prices
    priceEls.forEach(el => {
      el.textContent = isYearly ? el.dataset.yearly : el.dataset.monthly;
    });

    // Update period labels
    periodLabels.forEach(el => {
      el.textContent = isYearly ? '/month (billed yearly)' : '/month';
    });
  }

  monthlyBtn.addEventListener('click', () => setPeriod('monthly'));
  yearlyBtn.addEventListener('click',  () => setPeriod('yearly'));
}


// ─────────────────────────────────────────────
// 3. SCROLL REVEAL (IntersectionObserver)
// ─────────────────────────────────────────────
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.feature-card, .testimonial-card, .pricing-card, details, .reveal'
  );

  if (!('IntersectionObserver' in window)) {
    // Fallback: just show everything
    targets.forEach(el => {
      el.style.opacity  = '1';
      el.style.transform = 'none';
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el, i) => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(18px)';
    el.style.transition = `opacity 0.55s ease ${i * 0.04}s, transform 0.55s ease ${i * 0.04}s`;
    observer.observe(el);
  });
}


// ─────────────────────────────────────────────
// 4. MARQUEE (duplicate items for seamless loop)
// ─────────────────────────────────────────────
function initMarquee() {
  const track    = document.getElementById('marquee-track');
  const template = document.getElementById('marquee-items');

  if (!track || !template) return;

  // Duplicate content for seamless infinite loop
  track.innerHTML = template.innerHTML + template.innerHTML;
}


// ─────────────────────────────────────────────
// 5. STICKY NAV — add shadow on scroll
// ─────────────────────────────────────────────
function initStickyNav() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => {
    const scrolled = window.scrollY > 20;
    header.classList.toggle('shadow-lg',         scrolled);
    header.classList.toggle('shadow-black/30',   scrolled);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}


// ─────────────────────────────────────────────
// 6. ACTIVE NAV LINK highlight on scroll
// ─────────────────────────────────────────────
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            const active = link.getAttribute('href') === `#${entry.target.id}`;
            link.classList.toggle('text-paper', active);
            link.classList.toggle('text-mist',  !active);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach(s => observer.observe(s));
}


// ─────────────────────────────────────────────
// 7. TYPED HERO SUGGESTION (rotate suggestions)
// ─────────────────────────────────────────────
function initTypedSuggestion() {
  const suggestionEl = document.getElementById('drift-suggestion');
  if (!suggestionEl) return;

  const suggestions = [
    '...ending — as if this were just an ordinary Thursday.',
    '...collapsing. The harbour lights blurred in the rising fog.',
    '...burning. She had seen that look before, years ago.',
    '...unravelling, one careful thread at a time.',
  ];

  let current = 0;

  function rotateSuggestion() {
    suggestionEl.style.opacity = '0';
    setTimeout(() => {
      current = (current + 1) % suggestions.length;
      suggestionEl.textContent = suggestions[current];
      suggestionEl.style.opacity = '1';
    }, 400);
    suggestionEl.style.transition = 'opacity 0.4s ease';
  }

  setInterval(rotateSuggestion, 4000);
}


// ─────────────────────────────────────────────
// INIT — run after DOM is ready
// ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initPricingToggle();
  initScrollReveal();
  initMarquee();
  initStickyNav();
  initActiveNavLinks();
  initTypedSuggestion();
});