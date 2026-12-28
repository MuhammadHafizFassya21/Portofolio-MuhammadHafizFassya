/* Card entrance and hover animations (Motion, https://motion.dev). */
(function () {
  'use strict';

  // Without Motion, or with reduced motion, cards stay visible and keep their CSS hover.
  if (!window.Motion) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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

  document.querySelectorAll(HOVER_CARDS + ', ' + PANELS).forEach(function (card) {
    card.dataset.motion = 'waiting';
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';

    Motion.inView(card, function () {
      var delay = rowDelay(card);
      animate(card, { y: [40, 0] }, { type: 'spring', stiffness: 120, damping: 18, delay: delay });
      animate(card, { opacity: 1 }, { duration: 0.5, delay: delay }).then(function () {
        card.dataset.motion = 'in';
      });
    }, { margin: '0px 0px -8% 0px' });
  });

  Motion.hover(HOVER_CARDS, function (card) {
    var spring = { type: 'spring', stiffness: 320, damping: 20 };
    animate(card, { y: -8, scale: 1.02 }, spring);
    return function () { animate(card, { y: 0, scale: 1 }, spring); };
  });
})();
