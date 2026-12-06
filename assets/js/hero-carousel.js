(() => {
  const hero = document.querySelector('#hero');
  if (!hero) return;
  const slides = ['book', 'rio', 'san-diego'].map((name, index) => {
    const slide = document.createElement('div');
    slide.className = 'hero-slide hero-slide-' + name + (index === 0 ? ' is-active' : '');
    slide.setAttribute('aria-hidden', 'true');
    hero.prepend(slide);
    return slide;
  });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let current = 0;
  window.setInterval(() => {
    slides[current].classList.remove('is-active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('is-active');
  }, 10000);
})();
