// AI Assistance Documentation
// Asked for help checking my JavaScript for a dark/light mode toggle
// button. The button wasn't responding when clicked.

// AI Output: Identified bugs in my code (an incorrect use of
// getElementById with a "#", and a typo in my theme comparison)
// and explained how event listeners work. Also suggested using
// localStorage to remember the visitor's theme choice.

// What I wrote myself: The selector for the toggle button, the
// if/else conditions, and the overall toggle logic.

// Update: Added active-link highlighting, a click-to-enlarge image
// viewer, a back-to-top button and a safer ScrollReveal setup
// with AI assistance (Claude).

// ---------------------------------------------------------
// Theme toggle (light / dark)
// ---------------------------------------------------------

// find the theme mode toggle button
const themeToggle = document.getElementById('theme-mode-toggle');

// function to toggle between light and dark mode
function updateToggle(theme) {
  if (theme === 'dark') {
    themeToggle.textContent = '☀️'; // sun icon for light mode
    themeToggle.setAttribute('aria-label', 'Switch to light mode');
  } else {
    themeToggle.textContent = '🌙'; // moon icon for dark mode
    themeToggle.setAttribute('aria-label', 'Switch to dark mode');
  }
}

// Logo dark/light mode change
function updateLogo(theme) {
  const logo = document.querySelector('#site-logo');
  if (!logo) return; // nothing to do if the logo isn't on the page

  if (theme === 'dark') {
    logo.src = 'images/Dlogo2.png'; // Change to dark mode logo
  } else {
    logo.src = 'images/Dlogo.png'; // Change to light mode logo
  }
}

// Saving can fail in private browsing, so it is wrapped in try/catch
function saveTheme(theme) {
  try {
    localStorage.setItem('theme', theme); // Save the user's preference
  } catch (e) {
    // ignore: the toggle still works, it just won't be remembered
  }
}

// Checking the current theme
let currentTheme = 'light';
try {
  currentTheme = localStorage.getItem('theme') || 'light';
} catch (e) {
  currentTheme = 'light';
}
document.documentElement.setAttribute('data-theme', currentTheme); // Apply the saved theme

// update the toggle button and logo based on the current theme
updateToggle(currentTheme);
updateLogo(currentTheme);

// add an event listener to the button to toggle the theme
themeToggle.addEventListener('click', function () {
  // Switch between light and dark mode
  if (currentTheme === 'light') {
    currentTheme = 'dark';
  } else {
    currentTheme = 'light';
  }

  // Apply the new theme
  document.documentElement.setAttribute('data-theme', currentTheme);

  // Update the toggle button and the logo
  updateToggle(currentTheme);
  updateLogo(currentTheme);

  saveTheme(currentTheme);
});

// ---------------------------------------------------------
// Highlight the nav link for the section currently on screen
// ---------------------------------------------------------
const navLinks = document.querySelectorAll('nav a[href^="#"]');
const sections = document.querySelectorAll('main section[id]');

if ('IntersectionObserver' in window && sections.length) {
  const navObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    },
    // a section counts as "current" when it crosses the middle of the screen
    { rootMargin: '-45% 0px -50% 0px' }
  );

  sections.forEach(function (section) {
    navObserver.observe(section);
  });
}

// ---------------------------------------------------------
// Back-to-top button
// ---------------------------------------------------------
const toTop = document.querySelector('.to-top');

if (toTop) {
  window.addEventListener(
    'scroll',
    function () {
      toTop.classList.toggle('show', window.scrollY > 600);
    },
    { passive: true }
  );
}

// ---------------------------------------------------------
// Click-to-enlarge project images
// ---------------------------------------------------------
const lightbox = document.getElementById('lightbox');

if (lightbox && typeof lightbox.showModal === 'function') {
  const lightboxImg = lightbox.querySelector('img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const lightboxClose = lightbox.querySelector('.lightbox-close');

  function openLightbox(img) {
    const figure = img.closest('figure');
    const caption = figure ? figure.querySelector('figcaption') : null;

    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = caption ? caption.textContent : img.alt;
    lightbox.showModal();
  }

  document.querySelectorAll('img.zoomable').forEach(function (img) {
    // make the images reachable and usable with a keyboard too
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');

    img.addEventListener('click', function () {
      openLightbox(img);
    });
    img.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(img);
      }
    });
  });

  lightboxClose.addEventListener('click', function () {
    lightbox.close();
  });

  // clicking the dark area outside the picture closes it
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });
}

// ---------------------------------------------------------
// ScrollReveal animations (skipped if the library didn't load
// or if the visitor prefers reduced motion)
// ---------------------------------------------------------
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typeof ScrollReveal !== 'undefined' && !prefersReducedMotion) {
  // Initialize ScrollReveal
  const sr = ScrollReveal({
    distance: '40px',
    duration: 800,
    delay: 150,
    reset: false, // true for animations to repeat on scroll
  });

  // Hero Animations
  sr.reveal('.hero-paper', { origin: 'left' });
  sr.reveal('.hero-polaroid', { origin: 'right', delay: 300 });

  // About Me Animations
  sr.reveal('.about-card', {
    origin: 'bottom',
  });

  // Project Cards Animations
  sr.reveal('.project-card', {
    origin: 'bottom',
    interval: 150,
  });

  // Contact Animations
  sr.reveal('.contact-paper', {
    origin: 'bottom',
  });
}
