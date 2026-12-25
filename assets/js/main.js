(() => {
  // ========================================
  // SCROLL REVEAL + MICRO-INTERACTION SYSTEM
  // ========================================
  // Generic elements use `.reveal` (+ optional `.reveal-delay-*`) and toggle
  // `is-visible` via IntersectionObserver.
  // prefers-reduced-motion: skips animation, applies final visual state.

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const makeAllRevealsVisible = () => {
    document.querySelectorAll('.reveal').forEach((el) => {
      el.classList.add('is-visible');
    });
  };

  if (prefersReducedMotion) {
    makeAllRevealsVisible();
    return;
  }

  // Generic scroll reveals — fade + translateY. Add `.reveal` (+ optional
  // `.reveal-delay-*`) to any element to wire it up automatically.
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { root: null, rootMargin: '0px 0px -50px 0px', threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
})();
