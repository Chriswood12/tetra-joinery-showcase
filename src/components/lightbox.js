/**
 * Tilgængelig lysboks til både billeder og videoer.
 * Understøtter tastatur (← / → / Esc), touch-swipe og forrige/næste-knapper.
 */
export function createLightbox() {
  const modal = document.createElement('div');
  modal.id = 'gallery-lightbox';
  modal.className = 'lightbox';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-hidden', 'true');
  modal.setAttribute('aria-label', 'Billed- og videofremviser');

  modal.innerHTML = `
    <div class="lightbox-bar">
      <div class="lightbox-meta">
        <span id="lightbox-counter" class="lightbox-counter"></span>
        <span id="lightbox-caption" class="lightbox-caption"></span>
      </div>
      <button type="button" id="lightbox-close" class="lightbox-close" aria-label="Luk">
        Luk · Esc
      </button>
    </div>

    <div class="lightbox-stage">
      <button type="button" id="lightbox-prev" class="lightbox-nav lightbox-nav--prev" aria-label="Forrige">
        &#8249;
      </button>

      <div class="lightbox-media-wrap">
        <img id="lightbox-img" class="lightbox-media" src="" alt="" hidden />
        <video id="lightbox-video" class="lightbox-media" controls autoplay muted playsinline hidden></video>
      </div>

      <button type="button" id="lightbox-next" class="lightbox-nav lightbox-nav--next" aria-label="Næste">
        &#8250;
      </button>
    </div>
  `;

  document.body.appendChild(modal);

  const imgEl = modal.querySelector('#lightbox-img');
  const videoEl = modal.querySelector('#lightbox-video');
  const captionEl = modal.querySelector('#lightbox-caption');
  const counterEl = modal.querySelector('#lightbox-counter');
  const closeBtn = modal.querySelector('#lightbox-close');
  const prevBtn = modal.querySelector('#lightbox-prev');
  const nextBtn = modal.querySelector('#lightbox-next');
  const stageEl = modal.querySelector('.lightbox-stage');

  let currentItems = [];
  let currentIndex = 0;
  let lastTrigger = null;
  let touchStartX = null;
  let touchStartY = null;

  function clearVideo() {
    videoEl.pause();
    videoEl.removeAttribute('src');
    videoEl.load();
    videoEl.hidden = true;
  }

  function renderSlide() {
    if (!currentItems.length) return;
    const item = currentItems[currentIndex];
    const hasMultiple = currentItems.length > 1;

    prevBtn.hidden = !hasMultiple;
    nextBtn.hidden = !hasMultiple;
    counterEl.textContent = `${currentIndex + 1} / ${currentItems.length}`;
    captionEl.textContent = item.caption || item.alt || '';

    clearVideo();
    imgEl.hidden = true;

    if (item.type === 'video') {
      imgEl.removeAttribute('src');
      videoEl.src = item.src;
      videoEl.muted = true;
      videoEl.volume = 0;
      videoEl.hidden = false;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } else {
      imgEl.src = item.src;
      imgEl.alt = item.alt || '';
      imgEl.hidden = false;
    }
  }

  function step(delta) {
    if (currentItems.length <= 1) return;
    currentIndex = (currentIndex + delta + currentItems.length) % currentItems.length;
    renderSlide();
  }

  function close() {
    if (!modal.classList.contains('is-open')) return;
    clearVideo();
    imgEl.removeAttribute('src');
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }

    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  function open(items, index = 0, triggerEl = null) {
    if (!items || !items.length) return;
    currentItems = items;
    currentIndex = Math.max(0, Math.min(index, items.length - 1));
    lastTrigger = triggerEl || document.activeElement;

    renderSlide();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target === stageEl) {
      close();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      close();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    }
  });

  stageEl.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  stageEl.addEventListener(
    'touchend',
    (e) => {
      if (touchStartX === null || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      touchStartX = null;
      touchStartY = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        step(dx > 0 ? -1 : 1);
      }
    },
    { passive: true }
  );

  return { open, close };
}
