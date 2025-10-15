(function(){
    const slidesEl = document.getElementById('slides');
    const slides = Array.from(document.querySelectorAll('.slide'));
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('dots');
    const slideshow = document.getElementById('slideshow');

    let currentIndex = 0;
    const slideCount = slides.length;
    const AUTO_DELAY = 3000;
    let autoTimer = null;

    // create dots
    slides.forEach((_, i) => {
      const d = document.createElement('div');
      d.className = 'dot' + (i === 0 ? ' active' : '');
      d.dataset.index = i;
      d.addEventListener('click', e => goTo(parseInt(e.currentTarget.dataset.index)));
      dotsContainer.appendChild(d);
    });

    function update(){
      const x = -currentIndex * 100;
      slidesEl.style.transform = `translateX(${x}%)`;
      Array.from(dotsContainer.children).forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    function goTo(i){
      currentIndex = (i + slideCount) % slideCount;
      update();
      restartAuto();
    }

    function next(){ goTo(currentIndex + 1); }
    function prev(){ goTo(currentIndex - 1); }

    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);

    // keyboard navigation
    document.addEventListener('keydown', e => {
      if(e.key === 'ArrowLeft') prev();
      if(e.key === 'ArrowRight') next();
    });

    // autoplay
    function startAuto(){
      stopAuto();
      autoTimer = setInterval(next, AUTO_DELAY);
    }
    function stopAuto(){
      if(autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    }
    function restartAuto(){ stopAuto(); startAuto(); }

    slideshow.addEventListener('mouseenter', stopAuto);
    slideshow.addEventListener('mouseleave', startAuto);

    // start
    update();
    startAuto();
  })();