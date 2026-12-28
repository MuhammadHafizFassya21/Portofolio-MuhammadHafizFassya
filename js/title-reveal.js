/* Section titles appear word by word on scroll (GSAP + ScrollTrigger). */
document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // Without GSAP, or with reduced motion, titles simply stay visible.
  if (!window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  function reveal(title) {
    // Split on enter, not on load: the language switcher replaces textContent.
    var words = title.textContent.trim().split(/\s+/).map(function (word) {
      var span = document.createElement('span');
      span.textContent = word;
      span.style.display = 'inline-block';
      return span;
    });
    title.replaceChildren.apply(title, words.flatMap(function (span, i) {
      return i ? [' ', span] : [span];
    }));

    gsap.set(title, { opacity: 1 });
    gsap.from(words, { opacity: 0, y: 40, duration: 0.7, ease: 'power3.out', stagger: 0.15 });
  }

  var titles = '.section-title[data-i18n], .section-title [data-i18n], .cam-analytics__title';
  gsap.utils.toArray(titles).forEach(function (title) {
    gsap.set(title, { opacity: 0 });
    ScrollTrigger.create({
      trigger: title,
      start: 'top 85%',
      once: true,
      onEnter: function () { reveal(title); }
    });
  });

  // Lazy images and project filters change the page height after load.
  new ResizeObserver(function () { ScrollTrigger.refresh(true); }).observe(document.body);
});
