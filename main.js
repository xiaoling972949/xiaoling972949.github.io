/* =========================================================
   Personal homepage — CSI205TC Coursework, Question 2
   Vanilla JavaScript: no libraries, no external requests.
   ========================================================= */
(function () {
  'use strict';

  var THEME_KEY = 'homepage-theme';
  var root = document.documentElement;

  /* ---------------------------------------------------------
     1. Colour theme
     Saved choice wins; otherwise follow the operating system.
     --------------------------------------------------------- */
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    var button = document.getElementById('themeToggle');
    if (button) {
      button.setAttribute('aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      button.title = theme === 'dark' ? 'Light theme' : 'Dark theme';
    }
  }

  function storedTheme() {
    try {
      return window.localStorage.getItem(THEME_KEY);
    } catch (error) {
      return null;                       /* storage may be blocked */
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      /* ignore: the page still works, the choice is just not remembered */
    }
  }

  var prefersDark = window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(storedTheme() || (prefersDark ? 'dark' : 'light'));

  var toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      saveTheme(next);
    });
  }

  /* ---------------------------------------------------------
     2. Mobile menu
     --------------------------------------------------------- */
  var menuToggle = document.getElementById('navToggle');
  var menu = document.getElementById('navMenu');

  if (menuToggle && menu) {
    menuToggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    /* close the menu after choosing a destination */
    menu.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        menu.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------------------------------------------------------
     3. Highlight the nav link of the section in view
     --------------------------------------------------------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var sections = links
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        links.forEach(function (link) {
          link.classList.toggle('is-active',
            link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ---------------------------------------------------------
     4. Footer year
     --------------------------------------------------------- */
  var year = document.getElementById('year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
