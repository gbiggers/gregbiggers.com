/* Hamburger menu (phone / narrow header). Replaces the toggle that used to live in Squarespace's
   site-bundle.js. The open menu itself is pure CSS keyed off body.header--menu-open; this file only
   flips the state classes, the screen-reader labels, and aria-expanded. */
(function () {
  var OPEN = 'header--menu-open';
  var body = document.body;
  var header = document.querySelector('header.header');
  var hadDarkBold = header ? header.classList.contains('dark-bold') : false;

  function burgers() { return Array.prototype.slice.call(document.querySelectorAll('.header-burger-btn')); }

  function setOpen(open) {
    body.classList.toggle(OPEN, open);
    if (header && hadDarkBold) header.classList.toggle('dark-bold', !open);
    burgers().forEach(function (b) {
      b.classList.toggle('burger--active', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      var o = b.querySelector('.js-header-burger-open-title');
      var c = b.querySelector('.js-header-burger-close-title');
      if (o) o.hidden = open;
      if (c) c.hidden = !open;
    });
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('.header-burger-btn')) { setOpen(!body.classList.contains(OPEN)); return; }
    /* choosing a link inside the open menu closes it */
    if (body.classList.contains(OPEN) && t.closest('.header-menu a')) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.classList.contains(OPEN)) setOpen(false);
  });

  /* rotating a phone / widening the window past the burger breakpoint: don't leave the page scroll-locked */
  window.addEventListener('resize', function () {
    if (!body.classList.contains(OPEN)) return;
    var visible = burgers().some(function (b) { return b.offsetWidth > 0; });
    if (!visible) setOpen(false);
  });
})();
