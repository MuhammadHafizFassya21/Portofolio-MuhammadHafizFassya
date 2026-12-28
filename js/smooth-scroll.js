/* Page smooth scroll (Lenis). Menu links use window.smoothScroll in js/script.js. */
(function () {
  'use strict';

  // Without Lenis, or with reduced motion, the page scrolls natively.
  if (!window.Lenis) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // allowNestedScroll: modals and log panels keep their own scroll.
  // smoothKeyboard: otherwise the tail of a wheel scroll cancels End, Home or Space.
  var lenis = new Lenis({ autoRaf: true, allowNestedScroll: true, smoothKeyboard: true });
  window.smoothScroll = lenis;

  // Every modal locks the page with body { overflow: hidden }; Lenis must follow it.
  new MutationObserver(function () {
    var locked = document.body.style.overflow === 'hidden';
    if (locked === lenis.isStopped) return;
    if (locked) lenis.stop();
    else lenis.start();
  }).observe(document.body, { attributes: true, attributeFilter: ['style'] });
})();
