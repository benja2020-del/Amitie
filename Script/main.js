function setupCarousel(options) {
  const container = document.querySelector(options.container);
  if (!container) return;

  const track = container.querySelector(options.track);
  const slides = track ? Array.from(track.querySelectorAll(options.item)) : [];
  const nextBtn = container.querySelector('.next');
  const prevBtn = container.querySelector('.prev');
  const dotsContainer = options.dots ? container.querySelector(options.dots) : null;

  let index = 0;
  let intervalId;

  function updateDots() {
    if (!dotsContainer) return;
    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('active', dotIndex === index);
    });
  }

  function updateCarousel() {
    if (!slides.length || !track) return;
    const width = slides[0].clientWidth;
    track.style.transform = `translateX(${-index * width}px)`;
    updateDots();
  }

  function showNext() {
    index = (index + 1) % slides.length;
    updateCarousel();
  }

  function showPrev() {
    index = (index - 1 + slides.length) % slides.length;
    updateCarousel();
  }

  function createDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.classList.add('dot');
      if (i === index) dot.classList.add('active');
      dot.type = 'button';
      dot.addEventListener('click', () => {
        index = i;
        updateCarousel();
        stopAutoSlide();
        startAutoSlide();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    intervalId = setInterval(showNext, options.autoplay || 5000);
  }

  function stopAutoSlide() {
    if (intervalId) clearInterval(intervalId);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      showNext();
      stopAutoSlide();
      startAutoSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      showPrev();
      stopAutoSlide();
      startAutoSlide();
    });
  }

  window.addEventListener('resize', updateCarousel);

  container.addEventListener('mouseenter', stopAutoSlide);
  container.addEventListener('mouseleave', startAutoSlide);

  createDots();
  updateCarousel();
  startAutoSlide();
}

setupCarousel({
  container: '.carousel-container',
  track: '.carousel-track',
  item: '.carousel-item',
  dots: '.carousel-dots',
  autoplay: 5000,
});

setupCarousel({
  container: '.carousel-container-news',
  track: '.news-track',
  item: '.carousel-item-news',
  dots: '.carousel-dots-news',
  autoplay: 7000,
});

setupCarousel({
  container: '.temoignage-container',
  track: '.temoignage-track',
  item: '.temoignage-item',
  dots: '.carousel-dots-temoignage',
  autoplay: 6000,
});