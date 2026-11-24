/* HOMIX — shared UI behaviour (all pages) */
(function () {
  var doc = document.documentElement;
  doc.classList.add('js');

  document.addEventListener('DOMContentLoaded', function () {
    var navbar = document.querySelector('.navbar');

    /* Navbar shadow after scrolling */
    function onScroll() {
      if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 10);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* Collapse the mobile menu after choosing a link */
    var menu = document.getElementById('navbarNav');
    document.querySelectorAll('.navbar .nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (menu && menu.classList.contains('show') && window.bootstrap) {
          bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
      });
    });

    /* Highlight the nav link of the section in view (index page only) */
    var links = Array.prototype.slice.call(document.querySelectorAll('.navbar .nav-link'));
    var tracked = [];
    links.forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var hash = href.indexOf('#') > -1 ? href.slice(href.indexOf('#')) : '';
      var onIndexPage = href.charAt(0) === '#';
      var target = onIndexPage && hash.length > 1 ? document.querySelector(hash) : null;
      if (target) tracked.push({ link: a, el: target });
    });
    if (tracked.length && 'IntersectionObserver' in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          tracked.forEach(function (t) {
            t.link.classList.toggle('active', t.el === entry.target);
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      tracked.forEach(function (t) { spy.observe(t.el); });
    }

    /* Scroll reveal (fade + slide up) */
    var targets = document.querySelectorAll(
      'main section .container > .row > *, .box-contain, .card, .process-step, .card1, .mySwiper, .contact-section h2, .contact-section h6'
    );
    targets.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.setProperty('--d', ((i % 4) * 0.08) + 's');
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      targets.forEach(function (el) { io.observe(el); });
    } else {
      targets.forEach(function (el) { el.classList.add('in-view'); });
    }

    /* Service cards: tap to flip on touch devices */
    var canHover = window.matchMedia('(hover: hover)').matches;
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (canHover || e.target.closest('a')) return;
        document.querySelectorAll('.card.is-flipped').forEach(function (c) {
          if (c !== card) c.classList.remove('is-flipped');
        });
        card.classList.toggle('is-flipped');
      });
    });
  });
})();
