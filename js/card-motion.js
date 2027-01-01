/* Card entrance and hover animations (Motion, https://motion.dev). */
(function () {
  'use strict';

  // Without Motion, cards stay visible and keep their CSS hover.
  if (!window.Motion) return;
  // Runs even under prefers-reduced-motion (owner's choice): Windows reports it whenever its
  // animation effects are off, which switched this off on desktop.

  var animate = Motion.animate;
  var HOVER_CARDS = '.project-card, .cert-card, .content-card, .ambassador-card, .cam-stat, ' +
    '#experience .group > .rounded-2xl, #contact .rounded-2xl';
  // Large panels only enter; lifting them on hover would move the controls inside.
  var PANELS = '.cam-panel, .cam-proofs, #hiring-manager .rounded-2xl';

  // Cards sharing a row enter one after another.
  function rowDelay(card) {
    var row = Array.from(card.parentElement.children).filter(function (sibling) {
      return sibling.offsetTop === card.offsetTop;
    });
    return Math.min(row.indexOf(card), 4) * 0.08;
  }

  function enter(card) {
    if (card.matches(HOVER_CARDS)) card.classList.add('motion-hover');
    // Slide only, never fade: a card hidden until it is in view blinks on a fast scroll.
    card.dataset.motion = '';
    card.style.transform = 'translateY(70px)';

    Motion.inView(card, function () {
      animate(card, { y: [70, 0] }, { type: 'spring', stiffness: 90, damping: 16, delay: rowDelay(card) });
    });
  }

  // Cards passing under a resting cursor must not light up: no hover while the page moves fast.
  var root = document.documentElement;
  var lastY = window.scrollY;
  var lastMove = 0;
  var settle;
  // As soon as the mouse really moves, cards are hoverable and clickable again.
  window.addEventListener('pointermove', function (event) {
    if (!event.movementX && !event.movementY) return;
    lastMove = performance.now();
    root.classList.remove('is-scrolling');
  }, { passive: true });
  window.addEventListener('scroll', function () {
    var distance = Math.abs(window.scrollY - lastY);
    lastY = window.scrollY;
    // The slow tail of a smooth scroll must not block clicks.
    if (distance < 3 || performance.now() - lastMove < 300) return;
    root.classList.add('is-scrolling');
    clearTimeout(settle);
    settle = setTimeout(function () {
      root.classList.remove('is-scrolling');
    }, 100);
  }, { passive: true });

  function hover(card) {
    var spring = { type: 'spring', stiffness: 320, damping: 20 };
    animate(card, { y: -8, scale: 1.02 }, spring);
    return function () { animate(card, { y: 0, scale: 1 }, spring); };
  }

  // Skips cards already set up, so it can run again once the data cards exist.
  function setUp() {
    var fresh = function (selector) {
      return Array.from(document.querySelectorAll(selector)).filter(function (card) { return !('motion' in card.dataset); });
    };
    var cards = fresh(HOVER_CARDS);
    if (cards.length) Motion.hover(cards, hover);
    cards.concat(fresh(PANELS)).forEach(enter);
  }
  setUp();
  window.portfolio.ready.then(setUp);
})();
